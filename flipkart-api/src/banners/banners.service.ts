import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHeroBannerDto } from './dto/create-hero-banner.dto';
import { UpdateHeroBannerDto } from './dto/update-hero-banner.dto';

@Injectable()
export class BannersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.heroBanner.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  findActive() {
    return this.prisma.heroBanner.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const banner = await this.prisma.heroBanner.findUnique({ where: { id } });
    if (!banner) throw new NotFoundException(`Hero banner #${id} not found`);
    return banner;
  }

  create(dto: CreateHeroBannerDto) {
    return this.prisma.heroBanner.create({
      data: {
        title: dto.title,
        subtitle: dto.subtitle ?? '',
        image: dto.image,
        ctaText: dto.ctaText ?? null,
        ctaLink: dto.ctaLink ?? null,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async update(id: number, dto: UpdateHeroBannerDto) {
    await this.findOne(id);

    return this.prisma.heroBanner.update({
      where: { id },
      data: {
        ...dto,
        subtitle: dto.subtitle ?? undefined,
        ctaText: dto.ctaText ?? undefined,
        ctaLink: dto.ctaLink ?? undefined,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.heroBanner.delete({ where: { id } });
    return { message: `Hero banner #${id} deleted`, id };
  }
}
