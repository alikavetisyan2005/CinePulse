import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MoviesModule } from './movies/movies.module';
import { PrismaModule } from './prisma/prisma.module';
import { CinemasModule } from './cinemas/cinemas.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ScreeningModule } from './screening/screening.module';
import { GenreModule } from './genre/genre.module';
import { WatchlistModule } from './watchlist/watchlist.module';
import { PaymentsModule } from './payments/payments.module';
import { TicketsModule } from './tickets/tickets.module';
import { FavoritesModule } from './favorites/favorites.module';


@Module({
  imports: [MoviesModule, PrismaModule, CinemasModule, UsersModule, AuthModule, ScreeningModule, GenreModule, WatchlistModule, PaymentsModule, TicketsModule, FavoritesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
