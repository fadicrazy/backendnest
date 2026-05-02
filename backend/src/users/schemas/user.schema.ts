import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ type: String, default: null, select: false })
  otp: string;

  @Prop({ type: Date, default: null, select: false })
  otpExpiry: Date;

  @Prop({ enum: ['user', 'admin'], default: 'user' })
  role: string;

  @Prop({ type: [String], default: [] })
  wishlist: string[]; // Array of car IDs
}

export const UserSchema = SchemaFactory.createForClass(User);
