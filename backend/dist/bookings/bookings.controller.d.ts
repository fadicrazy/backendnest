import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(req: any, dto: CreateBookingDto): Promise<import("./schemas/booking.schema").BookingDocument>;
    getMyBookings(req: any): Promise<import("./schemas/booking.schema").BookingDocument[]>;
    cancel(req: any, id: string): Promise<import("./schemas/booking.schema").BookingDocument>;
}
