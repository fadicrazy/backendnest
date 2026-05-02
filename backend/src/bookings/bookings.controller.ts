import {
  Controller, Post, Get, Delete, Body, Param, UseGuards, Request,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Request() req, @Body() dto: CreateBookingDto) {
    return this.bookingsService.create(req.user.userId, dto);
  }

  @Get('my')
  getMyBookings(@Request() req) {
    return this.bookingsService.getUserBookings(req.user.userId);
  }

  @Delete(':id')
  cancel(@Request() req, @Param('id') id: string) {
    return this.bookingsService.cancelBooking(id, req.user.userId);
  }
}
