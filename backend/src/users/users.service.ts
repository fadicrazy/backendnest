import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findById(id: string): Promise<UserDocument> {
    const user = await this.userModel.findById(id).select('-password -otp -otpExpiry');
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string, withSensitive = false): Promise<UserDocument | null> {
    const query = this.userModel.findOne({ email: email.toLowerCase() });
    if (withSensitive) query.select('+password +otp +otpExpiry');
    return query.exec();
  }

  async create(data: Partial<User>): Promise<UserDocument> {
    const user = new this.userModel(data);
    return user.save();
  }

  async updateById(id: string, update: Partial<User>): Promise<UserDocument | null> {
    return this.userModel
      .findByIdAndUpdate(id, update, { new: true })
      .select('-password -otp -otpExpiry');
  }

  async getProfile(userId: string) {
    return this.findById(userId);
  }

  async toggleWishlist(userId: string, carId: string) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const idx = user.wishlist.indexOf(carId);
    if (idx > -1) {
      user.wishlist.splice(idx, 1);
    } else {
      user.wishlist.push(carId);
    }
    await user.save();
    return { wishlist: user.wishlist };
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find().select('-password -otp -otpExpiry');
  }
}
