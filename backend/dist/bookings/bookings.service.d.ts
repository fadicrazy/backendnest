import { Model } from 'mongoose';
import { BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CarsService } from '../cars/cars.service';
export declare class BookingsService {
    private bookingModel;
    private carsService;
    constructor(bookingModel: Model<BookingDocument>, carsService: CarsService);
    create(userId: string, dto: CreateBookingDto): Promise<BookingDocument>;
    getUserBookings(userId: string): Promise<BookingDocument[]>;
    cancelBooking(bookingId: string, userId: string): Promise<BookingDocument>;
    findAll(): Promise<BookingDocument[]>;
    getStats(): Promise<{
        total: number;
        confirmed: number;
        cancelled: number;
        revenue: any;
    }>;
}
