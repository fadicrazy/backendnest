import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CarDocument = Car & Document;

@Schema({ timestamps: true })
export class Car {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  brand: string;

  @Prop({ required: true, min: 0 })
  pricePerDay: number;

  @Prop({
    required: true,
    enum: ['Sedan', 'SUV', 'Sports', 'Luxury', 'Electric', 'Convertible', 'Truck'],
  })
  category: string;

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ min: 0, max: 5, default: 4.5 })
  rating: number;

  @Prop({ default: 0 })
  totalReviews: number;

  @Prop({ trim: true })
  description: string;

  @Prop({ type: Object, default: {} })
  specs: {
    seats?: number;
    transmission?: string;
    fuel?: string;
    year?: number;
    mileage?: string;
    horsepower?: number;
    topSpeed?: number;
  };

  @Prop({ default: '#3B82F6' })
  color: string;

  @Prop({ default: 0 })
  totalBookings: number;
}

export const CarSchema = SchemaFactory.createForClass(Car);

// Text index for search
CarSchema.index({ name: 'text', brand: 'text', description: 'text' });
