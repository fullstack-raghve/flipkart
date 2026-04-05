import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class PaginationDto {
  @ApiPropertyOptional({ example: 20, description: 'Number of items to return' })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  limit?: number = 20;

  @ApiPropertyOptional({ example: 0, description: 'Number of items to skip' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  skip?: number = 0;
}

export class ProductsQueryDto extends PaginationDto {
  @ApiPropertyOptional({ example: 'price', description: 'Field to sort by (title, price, rating, stock)' })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({ example: 'asc', enum: ['asc', 'desc'] })
  @IsOptional()
  @IsString()
  order?: 'asc' | 'desc' = 'asc';
}

export class SearchQueryDto extends PaginationDto {
  @ApiPropertyOptional({ example: 'iphone', description: 'Search term' })
  @IsOptional()
  @IsString()
  q?: string;
}
