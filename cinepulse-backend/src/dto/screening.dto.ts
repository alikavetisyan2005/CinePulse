import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class SeatPriceDto {
  @IsInt()
  seatId!: number;

  @IsNumber()
  price!: number;
}

export class CreateScreeningDto {
  @IsNumber()
  movieId!: number;

  @IsNumber()
  hallId!: number;

  @IsString()
  startTime!: string;

  @IsString()
  endTime!: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SeatPriceDto)
  seatPrices?: SeatPriceDto[];
}
