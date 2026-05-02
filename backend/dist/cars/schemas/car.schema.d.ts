import { Document } from 'mongoose';
export type CarDocument = Car & Document;
export declare class Car {
    name: string;
    brand: string;
    pricePerDay: number;
    category: string;
    images: string[];
    isAvailable: boolean;
    rating: number;
    totalReviews: number;
    description: string;
    specs: {
        seats?: number;
        transmission?: string;
        fuel?: string;
        year?: number;
        mileage?: string;
        horsepower?: number;
        topSpeed?: number;
    };
    color: string;
    totalBookings: number;
}
export declare const CarSchema: import("mongoose").Schema<Car, import("mongoose").Model<Car, any, any, any, any, any, Car>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Car, Document<unknown, {}, Car, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    brand?: import("mongoose").SchemaDefinitionProperty<string, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    pricePerDay?: import("mongoose").SchemaDefinitionProperty<number, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    images?: import("mongoose").SchemaDefinitionProperty<string[], Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isAvailable?: import("mongoose").SchemaDefinitionProperty<boolean, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    rating?: import("mongoose").SchemaDefinitionProperty<number, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalReviews?: import("mongoose").SchemaDefinitionProperty<number, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    specs?: import("mongoose").SchemaDefinitionProperty<{
        seats?: number;
        transmission?: string;
        fuel?: string;
        year?: number;
        mileage?: string;
        horsepower?: number;
        topSpeed?: number;
    }, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    color?: import("mongoose").SchemaDefinitionProperty<string, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalBookings?: import("mongoose").SchemaDefinitionProperty<number, Car, Document<unknown, {}, Car, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Car & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Car>;
