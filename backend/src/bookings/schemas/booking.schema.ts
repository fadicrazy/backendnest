import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BookingDocument = Booking & Document;

@Schema({ timestamps: true })
export class Booking {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Car', required: true })
  carId: Types.ObjectId;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ required: true, min: 0 })
  totalPrice: number;

  @Prop({ required: true })
  totalDays: number;

  @Prop({ enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'confirmed' })
  status: string;

  // Snapshot of car details at time of booking
  @Prop({ type: Object })
  carSnapshot: {
    name: string;
    brand: string;
    image: string;
    pricePerDay: number;
  };
}

export const BookingSchema = SchemaFactory.createForClass(Booking);
