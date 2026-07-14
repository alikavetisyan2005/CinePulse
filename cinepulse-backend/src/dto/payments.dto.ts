import { IsInt, ArrayNotEmpty, IsArray } from 'class-validator';

export class CreatePaymentIntentDto {
  @IsInt()
  screeningId!: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  seatIds!: number[];
}