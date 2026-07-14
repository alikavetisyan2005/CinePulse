import { Injectable } from '@nestjs/common';
import { CreateCinemaDto } from 'src/dto/cinemaDto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CinemasService {
  constructor(private prisma: PrismaService) {}

  getAll() {
    return this.prisma.cinema.findMany();
  }

  getCinemaById(id: number) {
    return this.prisma.cinema.findUnique({
      where: { id },
    });
  }

  createCinema(cinema: CreateCinemaDto) {
    return this.prisma.cinema.create({
      data: cinema,
    });
  }

  async getHallSeats(id: number) {
    const hall = await this.prisma.hall.findUnique({
      where: { id },
      include: { seats: true },
    });
    return hall?.seats ?? [];
  }

  updateCinema(id: number, cinema: CreateCinemaDto) {
    return this.prisma.cinema.update({
      where: { id },
      data: cinema,
    });
  }

  deleteCinema(id: number) {
    return this.prisma.cinema.delete({
      where: { id },
    });
  }
}
