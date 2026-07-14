import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from 'src/dto/userDto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Roles } from 'src/auth/roles/roles.decorator';
import { Role } from 'src/auth/roles/role.enum';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService){}

    @UseGuards(AuthGuard('jwt'))
    @Get()
    getAllUsers(){
        return this.userService.getAllUsers()
    }

    @UseGuards(AuthGuard('jwt'))
    @Get(':id')
    getUserById(@Param('id') id: string){
        return this.userService.getUserById(+id)
    }

    @Post()
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(Role.ADMIN)
    createUser(@Body() user: CreateUserDto){
        return this.userService.createUser(user)
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() user: CreateUserDto){
        return this.userService.updateUser(+id, user)
    }

    @Delete(':id')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles(Role.ADMIN)
    deleteUser(@Param('id') id: string){
        return this.userService.deleteUser(+id)
    }
}
