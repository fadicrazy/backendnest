import { UsersService } from '../users/users.service';
import { BookingsService } from '../bookings/bookings.service';
import { CarsService } from '../cars/cars.service';
import { Model } from 'mongoose';
export declare class AdminController {
    private usersService;
    private bookingsService;
    private carsService;
    private carModel;
    constructor(usersService: UsersService, bookingsService: BookingsService, carsService: CarsService, carModel: Model<any>);
    getStats(): Promise<{
        total: number;
        confirmed: number;
        cancelled: number;
        revenue: any;
        totalUsers: number;
        totalCars: number;
        availableCars: number;
    }>;
    getAllUsers(): Promise<import("../users/schemas/user.schema").UserDocument[]>;
    getAllBookings(): Promise<import("../bookings/schemas/booking.schema").BookingDocument[]>;
}
