import { BadRequestException, Injectable } from '@nestjs/common';
import { LoginDto, RegisterDto } from 'src/dto/auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsersService } from 'src/users/users.service';
import bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService, 
        private usersService: UsersService,
        private JwtService: JwtService
    ){}

    async register(dto: RegisterDto){
        const existing = await this.prisma.user.findUnique({
            where: {email: dto.email}
        })

        if(existing){
            throw new BadRequestException("User with this email already exists")
        }

        const hashedPass = await bcrypt.hash(dto.password, 10);

        const user = await this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                password: hashedPass
            },
            select: {
                name: true,
                email: true
            }
        })

        return user;
    }

    async login(dto: LoginDto){
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email
            }
        })

        if(!user){
            throw new BadRequestException("User not found");
        }

        const match = await bcrypt.compare(dto.password, user.password)

        if(!match) throw new BadRequestException("Wrong credentials");

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role
        }

        const token = await this.JwtService.signAsync(payload)

        return {
            token: token,
            user:{
                id: user.id,
                email:user.email,
                role:user.role
            }
        }
    }
}
