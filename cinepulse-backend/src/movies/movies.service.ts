import { Injectable } from '@nestjs/common';
import { CreateMovieDto } from 'src/dto/movieDto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Movie } from 'src/types/movie';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}
  getAll() {
    return this.prisma.movie.findMany();
  }

  getUpcomingMovies() {
    return this.prisma.movie.findMany({
      where: {
        releaseDate: {
          gt: new Date(),
        },
      },
      orderBy: {
        releaseDate: 'asc',
      },
    });
  }

  getMoviesByCountry(country: string){
    return this.prisma.movie.findMany({
        where: {
            country:{
                equals: country,
            }
        }
    })
  }
  createMovie(movie: CreateMovieDto) {
    return this.prisma.movie.create({
      data: {
        ...movie,
        releaseDate: new Date(movie.releaseDate),
      },
    });
  }

  getMovieById(id: number) {
    return this.prisma.movie.findUnique({
      where: { id },
    });
  }

  updateMovie(id: number, movie: CreateMovieDto) {
    return this.prisma.movie.update({
      where: { id },
      data: movie,
    });
  }

  deleteMovie(id: number) {
    return this.prisma.movie.delete({
      where: { id },
    });
  }
}
