import { IsString, IsDateString } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  carId: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;
}
