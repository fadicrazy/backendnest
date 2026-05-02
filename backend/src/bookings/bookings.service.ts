import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CarsService } from '../cars/cars.service';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    private carsService: CarsService,
  ) {}

  async create(userId: string, dto: CreateBookingDto): Promise<BookingDocument> {
    const start = new Date(dto.startDate);
    const end = new Date(dto.endDate);
    const now = new Date();

    // Date validation
    if (start < now) throw new BadRequestException('Start date cannot be in the past');
    if (end <= start) throw new BadRequestException('End date must be after start date');

    // Get car
    const car = await this.carsService.findById(dto.carId);
    if (!car.isAvailable) throw new BadRequestException('This car is not available');

    // Check for conflicting bookings
    const conflict = await this.bookingModel.findOne({
      carId: dto.carId,
      status: { $in: ['confirmed', 'pending'] },
      $or: [
        { startDate: { $lte: end }, endDate: { $gte: start } },
      ],
    });
    if (conflict) throw new BadRequestException('Car is already booked for these dates');

    // Calculate price
    const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = totalDays * car.pricePerDay;

    // Create booking
    const booking = new this.bookingModel({
      userId: new Types.ObjectId(userId),
      carId: new Types.ObjectId(dto.carId),
      startDate: start,
      endDate: end,
      totalDays,
      totalPrice,
      status: 'confirmed',
      carSnapshot: {
        name: car.name,
        brand: car.brand,
        image: car.images[0] || '',
        pricePerDay: car.pricePerDay,
      },
    });

    await booking.save();

    // Update car booking count
    await this.carsService.update(dto.carId, { totalBookings: car.totalBookings + 1 });

    return booking;
  }

  async getUserBookings(userId: string): Promise<BookingDocument[]> {
    return this.bookingModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate('carId', 'name brand images pricePerDay')
      .sort({ createdAt: -1 })
      .exec();
  }

  async cancelBooking(bookingId: string, userId: string): Promise<BookingDocument> {
    const booking = await this.bookingModel.findById(bookingId);
    if (!booking) throw new NotFoundException('Booking not found');
    if (booking.userId.toString() !== userId) {
      throw new ForbiddenException('Not authorized');
    }
    if (booking.status === 'cancelled') {
      throw new BadRequestException('Booking already cancelled');
    }

    booking.status = 'cancelled';
    return booking.save();
  }

  async findAll(): Promise<BookingDocument[]> {
    return this.bookingModel
      .find()
      .populate('userId', 'name email')
      .populate('carId', 'name brand images')
      .sort({ createdAt: -1 })
      .exec();
  }

  async getStats() {
    const [total, confirmed, cancelled, revenue] = await Promise.all([
      this.bookingModel.countDocuments(),
      this.bookingModel.countDocuments({ status: 'confirmed' }),
      this.bookingModel.countDocuments({ status: 'cancelled' }),
      this.bookingModel.aggregate([
        { $match: { status: 'confirmed' } },
        { $group: { _id: null, total: { $sum: '$totalPrice' } } },
      ]),
    ]);

    return {
      total,
      confirmed,
      cancelled,
      revenue: revenue[0]?.total || 0,
    };
  }
}
