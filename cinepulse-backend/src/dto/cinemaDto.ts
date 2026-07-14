import { IsString} from "class-validator";

export class CreateCinemaDto{
    @IsString()
    name!: string;
    @IsString()
    address!: string;
    @IsString()
    logoUrl!: string
    @IsString()
    phone!: string
}
