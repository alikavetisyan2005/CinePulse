import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class WatchlistService {
  constructor(private readonly prisma: PrismaService) {}

  async getWatchlist(userId: number) {
    return this.prisma.watchlist.findMany({
      where: { userId },
      include: {
        movie: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async addToWatchlist(userId: number, movieId:number){
    const movie = await this.prisma.movie.findUnique({
        where: {
            id: movieId
        }
    })
    if(!movie) throw new NotFoundException("Movie not found")

    const existing = await this.prisma.watchlist.findUnique({
        where: {
            userId_movieId: {userId, movieId}
        }
    })

    if(existing) throw new ConflictException("Movie is already in watchlist");

    return this.prisma.watchlist.create({
        data: {userId, movieId},
        include: {
            movie: true
        }
    })
  }

  async removeFromWatchlist(userId: number, movieId: number){
    const movie = await this.prisma.watchlist.findUnique({
        where: {
            userId_movieId: {userId, movieId}
        }
    })

    if(!movie){
        throw new NotFoundException("Movie is not in watchlist")
    }

    return await this.prisma.watchlist.delete({
      where: { userId_movieId: { userId, movieId } },
    });
  
  }
}
