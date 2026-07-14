import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateScreeningDto } from '../dto/screening.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ScreeningsService {
  constructor(private prisma: PrismaService) {}

  getAllScreenings() {
    return this.prisma.screening.findMany({
      include: {
        hall: {
          include: {
            cinema: true,
          },
        },
        movie: true,
      },
    });
  }

  getScreeningById(id: number) {
    return this.prisma.screening.findUnique({
      where: { id },
    });
  }

  async getScreeningsSeats(id: number) {
    const screening = await this.prisma.screening.findUnique({
      where: { id },
      include: {
        hall: {
          include: {
            seats: true,
          },
        },
        screeningSeats: true,
      },
    });

    if (!screening) {
      throw new NotFoundException('Screening not found');
    }

    const tickets = await this.prisma.ticket.findMany({
      where: {
        screeningId: id,
        status: { in: ['RESERVED', 'SOLD'] },
      },
      select: {
        seatId: true,
        status: true,
      },
    });

    const ticketBySeat = new Map(tickets.map((t) => [t.seatId, t.status]));
    const screeningSeats = (screening as any).screeningSeats as
      | { seatId: number; price: number }[]
      | undefined;
    const priceBySeat = new Map(
      (screeningSeats ?? []).map((seatPrice) => [
        seatPrice.seatId,
        seatPrice.price,
      ]),
    );

    const hallSeats = (screening as any).hall?.seats as
      | { id: number; row: number; number: number; type: string }[]
      | undefined;
    const seats = (hallSeats ?? []).map((seat) => ({
      id: seat.id,
      row: seat.row,
      number: seat.number,
      type: seat.type,
      price: priceBySeat.get(seat.id) ?? 0,
      status: ticketBySeat.get(seat.id) ?? 'AVAILABLE',
    }));

    return {
      screeningId: screening.id,
      movieId: screening.movieId,
      hallId: screening.hallId,
      startTime: screening.startTime,
      endTime: screening.endTime,
      seats,
    };
  }

  async createScreening(dto: CreateScreeningDto) {
    return this.prisma.screening.create({
      data: {
        movieId: dto.movieId,
        hallId: dto.hallId,
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
        screeningSeats: dto.seatPrices
          ? {
              create: dto.seatPrices.map((seatPrice) => ({
                seatId: seatPrice.seatId,
                price: seatPrice.price,
              })),
            }
          : undefined,
      },
    });
  }

  async updateScreening(id: number, dto: CreateScreeningDto) {
    const existing = await this.prisma.screening.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new BadRequestException('Screening with this id does not exist');
    }

    return this.prisma.screening.update({
      where: { id },
      data: {
        movieId: dto.movieId,
        hallId: dto.hallId,
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
        screeningSeats: dto.seatPrices
          ? {
              deleteMany: {},
              create: dto.seatPrices.map((seatPrice) => ({
                seatId: seatPrice.seatId,
                price: seatPrice.price,
              })),
            }
          : undefined,
      },
    });
  }

  async deleteScreening(id: number) {
    const existing = await this.prisma.screening.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new BadRequestException('Screening with this id does not exists');
    }

    return this.prisma.screening.delete({
      where: { id },
    });
  }
}
