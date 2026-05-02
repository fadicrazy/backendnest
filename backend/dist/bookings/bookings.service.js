"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const booking_schema_1 = require("./schemas/booking.schema");
const cars_service_1 = require("../cars/cars.service");
let BookingsService = class BookingsService {
    bookingModel;
    carsService;
    constructor(bookingModel, carsService) {
        this.bookingModel = bookingModel;
        this.carsService = carsService;
    }
    async create(userId, dto) {
        const start = new Date(dto.startDate);
        const end = new Date(dto.endDate);
        const now = new Date();
        if (start < now)
            throw new common_1.BadRequestException('Start date cannot be in the past');
        if (end <= start)
            throw new common_1.BadRequestException('End date must be after start date');
        const car = await this.carsService.findById(dto.carId);
        if (!car.isAvailable)
            throw new common_1.BadRequestException('This car is not available');
        const conflict = await this.bookingModel.findOne({
            carId: dto.carId,
            status: { $in: ['confirmed', 'pending'] },
            $or: [
                { startDate: { $lte: end }, endDate: { $gte: start } },
            ],
        });
        if (conflict)
            throw new common_1.BadRequestException('Car is already booked for these dates');
        const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        const totalPrice = totalDays * car.pricePerDay;
        const booking = new this.bookingModel({
            userId: new mongoose_2.Types.ObjectId(userId),
            carId: new mongoose_2.Types.ObjectId(dto.carId),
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
        await this.carsService.update(dto.carId, { totalBookings: car.totalBookings + 1 });
        return booking;
    }
    async getUserBookings(userId) {
        return this.bookingModel
            .find({ userId: new mongoose_2.Types.ObjectId(userId) })
            .populate('carId', 'name brand images pricePerDay')
            .sort({ createdAt: -1 })
            .exec();
    }
    async cancelBooking(bookingId, userId) {
        const booking = await this.bookingModel.findById(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        if (booking.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('Not authorized');
        }
        if (booking.status === 'cancelled') {
            throw new common_1.BadRequestException('Booking already cancelled');
        }
        booking.status = 'cancelled';
        return booking.save();
    }
    async findAll() {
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
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(booking_schema_1.Booking.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        cars_service_1.CarsService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map