import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TicketsService } from './tickets.service';

@Controller('tickets')
@UseGuards(AuthGuard('jwt'))
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get('my')
  getMyTickets(@Req() request: { user: { userId: number } }) {
    return this.ticketsService.getMyTickets(request.user.userId);
  }
}
