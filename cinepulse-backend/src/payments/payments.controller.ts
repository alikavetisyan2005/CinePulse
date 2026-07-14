import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreatePaymentIntentDto } from '../dto/payments.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('intent')
  @UseGuards(AuthGuard('jwt'))
  createPaymentIntent(
    @Body() dto: CreatePaymentIntentDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.paymentsService.createIntent(
      request.user.userId,
      dto.screeningId,
      dto.seatIds,
    );
  }

  @Post('webhook')
  receiveWebhook(
    @Headers('stripe-signature') signature: string | undefined,
    @Req() request: { rawBody?: Buffer },
  ) {
    return this.paymentsService.handleWebhook(request.rawBody, signature);
  }

  @Post('confirm')
  @UseGuards(AuthGuard('jwt'))
  confirmPayment(
    @Body('paymentIntentId') paymentIntentId: unknown,
    @Req() request: { user: { userId: number } },
  ) {
    if (typeof paymentIntentId !== 'string') {
      throw new BadRequestException('paymentIntentId is required');
    }
    return this.paymentsService.confirmPayment(
      request.user.userId,
      paymentIntentId,
    );
  }

  @Post('direct')
  @UseGuards(AuthGuard('jwt'))
  directPayment(
    @Body() dto: CreatePaymentIntentDto,
    @Req() request: { user: { userId: number } },
  ) {
    return this.paymentsService.directPayment(
      request.user.userId,
      dto.screeningId,
      dto.seatIds,
    );
  }
}
