import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import Stripe from 'stripe';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private prisma: PrismaService) {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY is not configured');
    }

    this.stripe = new Stripe(secretKey);
  }

  async createIntent(userId: number, screeningId: number, seatIds: number[]) {
    const uniqueSeatIds = [...new Set(seatIds)];
    if (uniqueSeatIds.length !== seatIds.length) {
      throw new BadRequestException('Each seat can only be selected once');
    }

    const screening = await this.prisma.screening.findUnique({
      where: { id: screeningId },
      include: {
        hall: {
          include: { seats: true },
        },
        screeningSeats: true,
      },
    });

    if (!screening) {
      throw new NotFoundException('Screening not found');
    }

    const hallSeatIds = screening.hall?.seats.map((seat) => seat.id) ?? [];
    const invalidSeatIds = uniqueSeatIds.filter(
      (id) => !hallSeatIds.includes(id),
    );
    if (invalidSeatIds.length > 0) {
      throw new BadRequestException(
        'One or more seats are invalid for this screening',
      );
    }

    const unavailableTickets = await this.prisma.ticket.findMany({
      where: {
        screeningId,
        seatId: { in: uniqueSeatIds },
        status: { in: ['RESERVED', 'SOLD'] },
      },
      select: { seatId: true },
    });

    if (unavailableTickets.length > 0) {
      throw new BadRequestException(
        'One or more seats are no longer available',
      );
    }

    const priceBySeatId = new Map(
      screening.screeningSeats.map((seatPrice) => [
        seatPrice.seatId,
        seatPrice.price,
      ]),
    );

    const totalCents = uniqueSeatIds.reduce(
      (sum, seatId) => sum + (priceBySeatId.get(seatId) ?? 0) * 100,
      0,
    );

    if (totalCents <= 0) {
      throw new BadRequestException('Invalid seat pricing');
    }

    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: totalCents,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: {
        userId: String(userId),
        screeningId: String(screeningId),
        seatIds: uniqueSeatIds.join(','),
      },
    });

    if (!paymentIntent.client_secret) {
      throw new BadRequestException('Stripe did not return a client secret');
    }

    return { clientSecret: paymentIntent.client_secret, totalCents };
  }

  async handleWebhook(rawBody: Buffer | undefined, signature: string | undefined) {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!rawBody || !signature || !webhookSecret) {
      throw new BadRequestException('Missing Stripe webhook signature or secret');
    }

    const event = this.stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    if (event.type !== 'payment_intent.succeeded') {
      return { received: true };
    }

    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    await this.completePayment(paymentIntent);

    return { received: true };
  }

  async confirmPayment(userId: number, paymentIntentId: string) {
    const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') {
      throw new BadRequestException('Payment has not completed yet');
    }
    if (Number(paymentIntent.metadata.userId) !== userId) {
      throw new BadRequestException('This payment does not belong to the current user');
    }

    await this.completePayment(paymentIntent);
    return { completed: true };
  }

  async directPayment(userId: number, screeningId: number, seatIds: number[]) {
    const uniqueSeatIds = [...new Set(seatIds)];
    if (uniqueSeatIds.length === 0) {
      throw new BadRequestException('At least one seat must be selected');
    }

    const screening = await this.prisma.screening.findUnique({
      where: { id: screeningId },
      include: {
        hall: { include: { seats: true } },
        screeningSeats: true,
      },
    });

    if (!screening) {
      throw new NotFoundException('Screening not found');
    }

    const hallSeatIds = screening.hall?.seats.map((seat) => seat.id) ?? [];
    const invalidSeatIds = uniqueSeatIds.filter((id) => !hallSeatIds.includes(id));
    if (invalidSeatIds.length > 0) {
      throw new BadRequestException('One or more seats are invalid for this screening');
    }

    const unavailableTickets = await this.prisma.ticket.findMany({
      where: {
        screeningId,
        seatId: { in: uniqueSeatIds },
        status: { in: ['RESERVED', 'SOLD'] },
      },
      select: { seatId: true },
    });

    if (unavailableTickets.length > 0) {
      throw new BadRequestException('One or more seats are no longer available');
    }

    const priceBySeatId = new Map(
      screening.screeningSeats.map((s) => [s.seatId, s.price]),
    );

    const totalCents = uniqueSeatIds.reduce(
      (sum, seatId) => sum + (priceBySeatId.get(seatId) ?? 0) * 100,
      0,
    );

    if (totalCents <= 0) {
      throw new BadRequestException('Invalid seat pricing');
    }

    await this.prisma.$transaction(async (transaction) => {
      for (const seatId of uniqueSeatIds) {
        const existingTicket = await transaction.ticket.findUnique({
          where: { screeningId_seatId: { screeningId, seatId } },
          select: { id: true },
        });
        if (existingTicket) continue;

        const ticket = await transaction.ticket.create({
          data: {
            userId,
            screeningId,
            seatId,
            price: priceBySeatId.get(seatId) ?? 0,
            status: 'SOLD',
          },
        });

        await transaction.payment.create({
          data: {
            userId,
            ticketId: ticket.id,
            amount: (priceBySeatId.get(seatId) ?? 0) * 100,
            method: 'CARD',
            status: 'PAID',
          },
        });
      }
    });

    return { success: true, totalCents };
  }

  private async completePayment(paymentIntent: Stripe.PaymentIntent) {
    const userId = Number(paymentIntent.metadata.userId);
    const screeningId = Number(paymentIntent.metadata.screeningId);
    const seatIds = paymentIntent.metadata.seatIds
      .split(',')
      .map(Number)
      .filter(Number.isInteger);

    if (!Number.isInteger(userId) || !Number.isInteger(screeningId) || !seatIds.length) {
      throw new BadRequestException('Payment intent is missing ticket metadata');
    }

    const screeningSeats = await this.prisma.screeningSeat.findMany({
      where: { screeningId, seatId: { in: seatIds } },
      select: { seatId: true, price: true },
    });
    const prices = new Map(screeningSeats.map((seat) => [seat.seatId, seat.price]));

    await this.prisma.$transaction(async (transaction) => {
      for (const seatId of seatIds) {
        const existingTicket = await transaction.ticket.findUnique({
          where: { screeningId_seatId: { screeningId, seatId } },
          select: { id: true },
        });
        if (existingTicket) continue;

        const ticket = await transaction.ticket.create({
          data: {
            userId,
            screeningId,
            seatId,
            price: prices.get(seatId) ?? 0,
            status: 'SOLD',
          },
        });
        await transaction.payment.create({
          data: {
            userId,
            ticketId: ticket.id,
            amount: (prices.get(seatId) ?? 0) * 100,
            method: 'CARD',
            status: 'PAID',
          },
        });
      }
    });

  }
}
