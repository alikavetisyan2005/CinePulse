import { IsString, IsInt, IsDateString, IsOptional, IsArray } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title!: string;

  @IsInt()
  duration!: number;

  @IsDateString()
  releaseDate!: Date;

  @IsString()
  posterUrl!: string;

  @IsString()
  trailerUrl!: string;

  @IsString()
  language!: string;

  @IsString()
  country!: string;

  @IsArray()
  @IsOptional()
  genreIds?: number[]
}