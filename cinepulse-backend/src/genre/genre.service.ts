import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { createGenreDto, updateGenreDto } from 'src/dto/genre.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class GenreService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    return await this.prisma.genre.findMany();
  }

  async getGenreById(id: number) {
    return await this.prisma.genre.findUnique({
      where: { id },
      include: { movies: { include: { movie: true } } },
    });
  }

  async createGenre(dto: createGenreDto) {
    const existing = await this.prisma.genre.findFirst({
      where: {
        name: dto.name,
      },
    });
    if (existing) {
      throw new ConflictException('Genre with this name already exists');
    }

    return await this.prisma.genre.create({
      data: {
        name: dto.name,
      },
    });
  }

  async updateGenre(id: number, dto: updateGenreDto) {
    const genre = await this.prisma.genre.findFirst({
      where: {
        name: dto.name,
      },
    });

    if (!genre) throw new NotFoundException('Genre not found');

    if (dto.name) {
      const existing = await this.prisma.genre.findUnique({
        where: {
          name: dto.name,
        },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException('Genre name already taken');
      }
    }

    return await this.prisma.genre.update({
      where: { id },
      data: { name: dto.name },
    });
  }

  async deleteGenre(id: number){
    const genre = await this.prisma.genre.findUnique({
        where: {id}
    })
    if(!genre){
        throw new NotFoundException("Genre not found")
    }

    return await this.prisma.genre.delete({
        where: {id}
    })
  }
}
