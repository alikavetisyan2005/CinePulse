import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { WatchlistService } from './watchlist.service';
import { AuthGuard } from '@nestjs/passport';


@Controller('users/me/watchlist')
@UseGuards(AuthGuard('jwt'))
export class WatchlistController {
  constructor(private readonly watchlistService: WatchlistService) {}

  @Get()
  async getWatchlist(@Req() req) {
    const watchlist = await this.watchlistService.getWatchlist(req.user.userId);
    return { message: 'Successfully fetched watchlist', watchlist };
  }

  @Post(':movieId')
  async addToWatchlist(
    @Req() req,
    @Param('movieId', ParseIntPipe) movieId: number,
  ) {
    const item = await this.watchlistService.addToWatchlist(req.user.userId, movieId);
    return { message: 'Movie added to watchlist', item };
  }

  @Delete(':movieId')
  async removeFromWatchlist(
    @Req() req,
    @Param('movieId', ParseIntPipe) movieId: number,
  ) {
    await this.watchlistService.removeFromWatchlist(req.user.userId, movieId);
    return { message: 'Movie removed from watchlist' };
  }
}