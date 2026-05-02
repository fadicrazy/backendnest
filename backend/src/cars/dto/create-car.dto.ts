import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsEnum,
  IsArray,
  Min,
  Max,
  IsObject,
} from 'class-validator';

export class CreateCarDto {
  @IsString()
  name: string;

  @IsString()
  brand: string;

  @IsNumber()
  @Min(1)
  pricePerDay: number;

  @IsEnum(['Sedan', 'SUV', 'Sports', 'Luxury', 'Electric', 'Convertible', 'Truck'])
  category: string;

  @IsArray()
  @IsOptional()
  images?: string[];

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;

  @IsNumber()
  @Min(0)
  @Max(5)
  @IsOptional()
  rating?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsObject()
  @IsOptional()
  specs?: object;

  @IsString()
  @IsOptional()
  color?: string;
}
