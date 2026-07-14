import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class createGenreDto{
    @IsString()
    @IsNotEmpty()
    name!: string
}

export class updateGenreDto{
    @IsOptional()
    @IsString()
    name?: string
}