import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<import("./schemas/user.schema").UserDocument>;
    updateProfile(req: any, body: {
        name?: string;
    }): Promise<import("./schemas/user.schema").UserDocument | null>;
    toggleWishlist(req: any, carId: string): Promise<{
        wishlist: string[];
    }>;
}
