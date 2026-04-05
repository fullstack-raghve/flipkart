import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { BannersService } from './banners.service';
import { CreateHeroBannerDto } from './dto/create-hero-banner.dto';
import { UpdateHeroBannerDto } from './dto/update-hero-banner.dto';

@Controller('banners')
export class BannersController {
  constructor(private readonly bannersService: BannersService) {}

  @Get('hero')
  @ApiTags('banners')
  @ApiOperation({ summary: 'List active hero banners for the storefront' })
  @ApiResponse({ status: 200, description: 'Array of active hero banners ordered by sortOrder' })
  findActive() {
    return this.bannersService.findActive();
  }

  @Get('hero/all')
  @ApiTags('admin-banners')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] List all hero banners' })
  @ApiResponse({ status: 200, description: 'Array of all hero banners' })
  findAll() {
    return this.bannersService.findAll();
  }

  @Get('hero/:id')
  @ApiTags('admin-banners')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Get a single hero banner by ID' })
  @ApiResponse({ status: 200, description: 'Hero banner object' })
  @ApiResponse({ status: 404, description: 'Hero banner not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bannersService.findOne(id);
  }

  @Post('hero')
  @ApiTags('admin-banners')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Create a hero banner' })
  @ApiResponse({ status: 201, description: 'Hero banner created' })
  create(@Body() dto: CreateHeroBannerDto) {
    return this.bannersService.create(dto);
  }

  @Put('hero/:id')
  @ApiTags('admin-banners')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Update a hero banner' })
  @ApiResponse({ status: 200, description: 'Hero banner updated' })
  @ApiResponse({ status: 404, description: 'Hero banner not found' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateHeroBannerDto) {
    return this.bannersService.update(id, dto);
  }

  @Delete('hero/:id')
  @ApiTags('admin-banners')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Delete a hero banner' })
  @ApiResponse({ status: 200, description: 'Hero banner deleted' })
  @ApiResponse({ status: 404, description: 'Hero banner not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bannersService.remove(id);
  }
}
