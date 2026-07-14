import { IsInt, IsPositive } from "class-validator";

export class AddToWatchlistDto{
    @IsInt()
    @IsPositive()
    movieId!: number
}