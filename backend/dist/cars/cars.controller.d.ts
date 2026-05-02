import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    findAll(query: any): Promise<{
        cars: (import("mongoose").Document<unknown, {}, import("./schemas/car.schema").CarDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/car.schema").Car & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getFeatured(): Promise<import("./schemas/car.schema").CarDocument[]>;
    getCategories(): Promise<{
        categories: string[];
        brands: string[];
    }>;
    findOne(id: string): Promise<import("./schemas/car.schema").CarDocument>;
    create(dto: CreateCarDto): Promise<import("./schemas/car.schema").CarDocument>;
    update(id: string, dto: Partial<CreateCarDto>): Promise<import("./schemas/car.schema").CarDocument>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
