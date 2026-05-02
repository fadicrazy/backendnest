import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    findById(id: string): Promise<UserDocument>;
    findByEmail(email: string, withSensitive?: boolean): Promise<UserDocument | null>;
    create(data: Partial<User>): Promise<UserDocument>;
    updateById(id: string, update: Partial<User>): Promise<UserDocument | null>;
    getProfile(userId: string): Promise<UserDocument>;
    toggleWishlist(userId: string, carId: string): Promise<{
        wishlist: string[];
    }>;
    findAll(): Promise<UserDocument[]>;
}
