import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ScreeningsService } from './screening.service';
import { CreateScreeningDto } from '../dto/screening.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/roles/roles.guard';
import { Role } from 'src/auth/roles/role.enum';
import { Roles } from 'src/auth/roles/roles.decorator';

@Controller('screenings')
export class ScreeningController {
  constructor(private readonly screeningService: ScreeningsService) {}

  @Get()
  getAllScreenings() {
    return this.screeningService.getAllScreenings();
  }

  @Get(':id')
  getScreeningById(@Param('id', ParseIntPipe) id: number) {
    return this.screeningService.getScreeningById(id);
  }

  @Get(':id/seats')
  getScreeningSeats(@Param('id', ParseIntPipe) id: number) {
    return this.screeningService.getScreeningsSeats(id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  createScreening(@Body() dto: CreateScreeningDto) {
    return this.screeningService.createScreening(dto);
  }

  @Put(':id')
  updateScreening(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateScreeningDto,
  ) {
    return this.screeningService.updateScreening(id, dto);
  }

  @Delete(':id')
  deleteScreening(@Param('id', ParseIntPipe) id: number) {
    return this.screeningService.deleteScreening(id);
  }
}
