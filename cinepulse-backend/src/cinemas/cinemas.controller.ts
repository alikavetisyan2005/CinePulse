import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CinemasService } from './cinemas.service';
import { CreateCinemaDto } from 'src/dto/cinemaDto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/auth/roles/roles.decorator';
import { Role } from 'src/auth/roles/role.enum';
import { RolesGuard } from 'src/auth/roles/roles.guard';

@Controller('cinemas')
export class CinemasController {
  constructor(private readonly cinemasService: CinemasService) {}

  @Get()
  getAll() {
    return this.cinemasService.getAll();
  }

  @Get(':id')
  getCinemaById(@Param('id') id: string) {
    return this.cinemasService.getCinemaById(+id);
  }

  @Get('halls/:id/seats')
  getHallSeats(@Param('id', ParseIntPipe) id: number) {
    return this.cinemasService.getHallSeats(id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  createCinema(@Body() cinema: CreateCinemaDto) {
    return this.cinemasService.createCinema(cinema);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  updateCinemaById(@Param('id') id: string, @Body() cinema: CreateCinemaDto) {
    return this.cinemasService.updateCinema(+id, cinema);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @Delete(':id')
  deleteCinemaById(@Param('id') id: string) {
    return this.cinemasService.deleteCinema(+id);
  }
}
