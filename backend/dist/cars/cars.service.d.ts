import { Model } from 'mongoose';
import { Car, CarDocument } from './schemas/car.schema';
import { CreateCarDto } from './dto/create-car.dto';
export declare class CarsService {
    private carModel;
    constructor(carModel: Model<CarDocument>);
    findAll(query: {
        brand?: string;
        category?: string;
        minPrice?: number;
        maxPrice?: number;
        available?: boolean;
        search?: string;
        sort?: string;
        page?: number;
        limit?: number;
    }): Promise<{
        cars: (import("mongoose").Document<unknown, {}, CarDocument, {}, import("mongoose").DefaultSchemaOptions> & Car & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<CarDocument>;
    create(dto: CreateCarDto): Promise<CarDocument>;
    update(id: string, dto: Partial<Car>): Promise<CarDocument>;
    delete(id: string): Promise<{
        message: string;
    }>;
    getFeatured(): Promise<CarDocument[]>;
    getCategories(): Promise<{
        categories: string[];
        brands: string[];
    }>;
}
