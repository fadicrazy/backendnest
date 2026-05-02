import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UsersService } from '../users/users.service';
import { BookingsService } from '../bookings/bookings.service';
import { CarsService } from '../cars/cars.service';
import { InjectModel } from '@nestjs/mongoose';
import { Car } from '../cars/schemas/car.schema';
import { Model } from 'mongoose';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(
    private usersService: UsersService,
    private bookingsService: BookingsService,
    private carsService: CarsService,
    @InjectModel(Car.name) private carModel: Model<any>,
  ) {}

  @Get('stats')
  async getStats() {
    const [users, bookingStats, totalCars, availableCars] = await Promise.all([
      this.usersService.findAll(),
      this.bookingsService.getStats(),
      this.carModel.countDocuments(),
      this.carModel.countDocuments({ isAvailable: true }),
    ]);

    return {
      totalUsers: users.length,
      totalCars,
      availableCars,
      ...bookingStats,
    };
  }

  @Get('users')
  getAllUsers() {
    return this.usersService.findAll();
  }

  @Get('bookings')
  getAllBookings() {
    return this.bookingsService.findAll();
  }
}
