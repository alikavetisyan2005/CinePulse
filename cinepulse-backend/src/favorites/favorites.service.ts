import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class FavoritesService {
  constructor(private prisma: PrismaService) {}

  findAllForUser(userId: number) {
    return this.prisma.favorite.findMany({
      where: { userId },
      include: { movie: true },
    });
  }

  async add(userId: number, movieId: number) {
    return this.prisma.favorite.upsert({
      where: { userId_movieId: { userId, movieId } },
      create: { userId, movieId },
      update: {},
      include: { movie: true },
    });
  }

  async remove(userId: number, movieId: number) {
    await this.prisma.favorite.deleteMany({
      where: { userId, movieId },
    });
  }
}