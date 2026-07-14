import { Module } from '@nestjs/common';
import { ScreeningController } from './screening.controller';
import { ScreeningsService } from './screening.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ScreeningController],
  providers: [ScreeningsService]
})
export class ScreeningModule {}
