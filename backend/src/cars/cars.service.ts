import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Car, CarDocument } from './schemas/car.schema';
import { CreateCarDto } from './dto/create-car.dto';

@Injectable()
export class CarsService {
  constructor(@InjectModel(Car.name) private carModel: Model<CarDocument>) {}

  async findAll(query: {
    brand?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    available?: boolean;
    search?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) {
    const filter: any = {};

    if (query.brand) filter.brand = { $regex: query.brand, $options: 'i' };
    if (query.category) filter.category = query.category;
    if (query.available !== undefined) filter.isAvailable = query.available;
    if (query.minPrice || query.maxPrice) {
      filter.pricePerDay = {};
      if (query.minPrice) filter.pricePerDay.$gte = Number(query.minPrice);
      if (query.maxPrice) filter.pricePerDay.$lte = Number(query.maxPrice);
    }
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { brand: { $regex: query.search, $options: 'i' } },
        { description: { $regex: query.search, $options: 'i' } },
      ];
    }

    const sortMap: Record<string, any> = {
      price_asc: { pricePerDay: 1 },
      price_desc: { pricePerDay: -1 },
      rating: { rating: -1 },
      newest: { createdAt: -1 },
    };
    const sort = sortMap[query.sort as string] || { createdAt: -1 };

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

  async findById(id: string): Promise<CarDocument> {
    const car = await this.carModel.findById(id);
    if (!car) throw new NotFoundException('Car not found');
    return car;
  }

  async create(dto: CreateCarDto): Promise<CarDocument> {
    const car = new this.carModel(dto);
    return car.save();
  }

  async update(id: string, dto: Partial<Car>): Promise<CarDocument> {
    const car = await this.carModel.findByIdAndUpdate(id, dto, { new: true });
    if (!car) throw new NotFoundException('Car not found');
    return car;
  }

  async delete(id: string): Promise<{ message: string }> {
    const car = await this.carModel.findByIdAndDelete(id);
    if (!car) throw new NotFoundException('Car not found');
    return { message: 'Car deleted successfully' };
  }

  async getFeatured(): Promise<CarDocument[]> {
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
}
