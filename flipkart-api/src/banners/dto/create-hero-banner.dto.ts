import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateHeroBannerDto {
  @ApiProperty({ example: 'Big Savings on Top Picks' })
  @IsString()
  @MaxLength(120)
  title: string;

  @ApiPropertyOptional({ example: 'Fresh deals across electronics, fashion, and home essentials.' })
  @IsOptional()
  @IsString()
  @MaxLength(240)
  subtitle?: string;

  @ApiProperty({ example: '/uploads/hero-banner.jpg', description: 'Uploaded image URL or absolute URL' })
  @IsString()
  @Matches(/^(\/uploads\/|https?:\/\/)/, {
    message: 'Image must be an absolute URL or a /uploads/ path',
  })
  image: string;

  @ApiPropertyOptional({ example: 'Shop Now' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  ctaText?: string;

  @ApiPropertyOptional({ example: '/products', description: 'Internal path or absolute URL' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  ctaLink?: string;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ example: 1, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  sortOrder?: number;
}
