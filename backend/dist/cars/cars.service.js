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
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const car_schema_1 = require("./schemas/car.schema");
let CarsService = class CarsService {
    carModel;
    constructor(carModel) {
        this.carModel = carModel;
    }
    async findAll(query) {
        const filter = {};
        if (query.brand)
            filter.brand = { $regex: query.brand, $options: 'i' };
        if (query.category)
            filter.category = query.category;
        if (query.available !== undefined)
            filter.isAvailable = query.available;
        if (query.minPrice || query.maxPrice) {
            filter.pricePerDay = {};
            if (query.minPrice)
                filter.pricePerDay.$gte = Number(query.minPrice);
            if (query.maxPrice)
                filter.pricePerDay.$lte = Number(query.maxPrice);
        }
        if (query.search) {
            filter.$or = [
                { name: { $regex: query.search, $options: 'i' } },
                { brand: { $regex: query.search, $options: 'i' } },
                { description: { $regex: query.search, $options: 'i' } },
            ];
        }
        const sortMap = {
            price_asc: { pricePerDay: 1 },
            price_desc: { pricePerDay: -1 },
            rating: { rating: -1 },
            newest: { createdAt: -1 },
        };
        const sort = sortMap[query.sort] || { createdAt: -1 };
        const page = Number(query.page) || 1;
        const limit = Number(query.limit) || 12;
        const skip = (page - 1) * limit;
        const [cars, total] = await Promise.all([
            this.carModel.find(filter).sort(sort).skip(skip).limit(limit).exec(),
            this.carModel.countDocuments(filter),
        ]);
        return {
            cars,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findById(id) {
        const car = await this.carModel.findById(id);
        if (!car)
            throw new common_1.NotFoundException('Car not found');
        return car;
    }
    async create(dto) {
        const car = new this.carModel(dto);
        return car.save();
    }
    async update(id, dto) {
        const car = await this.carModel.findByIdAndUpdate(id, dto, { new: true });
        if (!car)
            throw new common_1.NotFoundException('Car not found');
        return car;
    }
    async delete(id) {
        const car = await this.carModel.findByIdAndDelete(id);
        if (!car)
            throw new common_1.NotFoundException('Car not found');
        return { message: 'Car deleted successfully' };
    }
    async getFeatured() {
        return this.carModel
            .find({ isAvailable: true })
            .sort({ rating: -1, totalBookings: -1 })
            .limit(6)
            .exec();
    }
    async getCategories() {
        const categories = await this.carModel.distinct('category');
        const brands = await this.carModel.distinct('brand');
        return { categories, brands };
    }
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(car_schema_1.Car.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CarsService);
//# sourceMappingURL=cars.service.js.map