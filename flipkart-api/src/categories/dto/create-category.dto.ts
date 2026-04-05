import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, Matches, IsOptional } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'smartphones', description: 'URL-safe slug (lowercase, hyphens)' })
  @IsString()
  @Matches(/^[a-z0-9-]+$/, { message: 'Slug must be lowercase letters, numbers, and hyphens only' })
  slug: string;

  @ApiProperty({ example: 'Smartphones', description: 'Display name' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' })
  @IsOptional()
  @IsString()
  image?: string;
}
