import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  getMyTickets(userId: number) {
    return this.prisma.ticket.findMany({
      where: { userId, status: 'SOLD' },
      orderBy: { createdAt: 'desc' },
      include: {
        seat: true,
        payment: true,
        screening: {
          include: {
            movie: true,
            hall: { include: { cinema: true } },
          },
        },
      },
    });
  }
}
