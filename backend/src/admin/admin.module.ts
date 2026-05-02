import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { UsersModule } from '../users/users.module';
import { BookingsModule } from '../bookings/bookings.module';
import { CarsModule } from '../cars/cars.module';

@Module({
  imports: [UsersModule, BookingsModule, CarsModule],
  controllers: [AdminController],
})
export class AdminModule {}
