import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/dto/userDto';
import { PrismaService } from 'src/prisma/prisma.service';
import { json } from 'stream/consumers';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService){}

    getAllUsers(){
        return this.prisma.user.findMany({
            select: {
                name: true,
                email: true,
                createdAt: true,
                id: true,
                role: true,
                avatarUrl: true
            }
        });
    }
    getUserById(id: number){
        return this.prisma.user.findUnique({
            where: {id},
            select: {
                id: true,
                name: true

            }
        })
    }

    async createUser(user: CreateUserDto){
        const {email, password} = user;
        if(!email || !password){
            throw new BadRequestException("Email or password are required fields") 
        }

        const existing = await this.prisma.user.findUnique({
            where: {email}
        })
        if(existing){
            throw new BadRequestException("Email is already in use") 
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        return this.prisma.user.create({
            data: {
                name: user.name,
                email,
                password: hashedPassword
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        })
    }

    async updateUser(id: number, user: CreateUserDto){
        const data: any = {name: user.name, email: user.email};

        if(user.password){
            data.password = await bcrypt.hash(user.password, 10)
        }
        return this.prisma.user.update({
            where: {id},
            data,
            select: {
                id: true,
                name: true,
                email: true
            }
        })
    }

    deleteUser(id: number){
        return this.prisma.user.delete({
            where: {id},
            select: {
                id: true,
                name: true,
                email: true
            }
        })
    }
}


