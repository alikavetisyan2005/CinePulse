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
import { AuthGuard } from '@nestjs/passport';
import { FavoritesService } from './favorites.service';

@Controller('users/me/favorites')
@UseGuards(AuthGuard('jwt'))
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  async getFavorites(@Req() req: { user: { userId: number } }) {
    const favorites = await this.favoritesService.findAllForUser(req.user.userId);
    return { message: 'Successfully fetched favorites', favorites };
  }

  @Post(':movieId')
  async addFavorite(
    @Req() req: { user: { userId: number } },
    @Param('movieId', ParseIntPipe) movieId: number,
  ) {
    const item = await this.favoritesService.add(req.user.userId, movieId);
    return { message: 'Movie added to favorites', item };
  }

  @Delete(':movieId')
  async removeFavorite(
    @Req() req: { user: { userId: number } },
    @Param('movieId', ParseIntPipe) movieId: number,
  ) {
    await this.favoritesService.remove(req.user.userId, movieId);
    return { message: 'Movie removed from favorites' };
  }
}
