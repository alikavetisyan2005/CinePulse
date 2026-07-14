import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from 'src/dto/movieDto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Roles } from 'src/auth/roles/roles.decorator';
import { Role } from 'src/auth/roles/role.enum';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}
  @Get()
  getMovies(@Query('country') country?: string) {
    if (country) {
      return this.moviesService.getMoviesByCountry(country);
    }
    return this.moviesService.getAll();
  }

  @Get('coming-soon')
  getComingSoonMovies() {
    return this.moviesService.getUpcomingMovies();
  }


  @Get(':id')
  getMovieById(@Param('id') id: string) {
    return this.moviesService.getMovieById(+id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  create(@Body() movie: CreateMovieDto) {
    return this.moviesService.createMovie(movie);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  update(@Param('id') id: string, @Body() movie: CreateMovieDto) {
    return this.moviesService.updateMovie(+id, movie);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  delete(@Param('id') id: string) {
    return this.moviesService.deleteMovie(+id);
  }
}
