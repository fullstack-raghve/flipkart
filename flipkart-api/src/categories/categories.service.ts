import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' },
      select: { slug: true, name: true, image: true },
    });
  }

  // Returns just slugs — matches DummyJSON GET /products/categories response
  async findAllSlugs(): Promise<string[]> {
    const cats = await this.prisma.category.findMany({ orderBy: { name: 'asc' }, select: { slug: true } });
    return cats.map((c) => c.slug);
  }

  async create(dto: CreateCategoryDto) {
    const exists = await this.prisma.category.findUnique({ where: { slug: dto.slug } });
    if (exists) throw new ConflictException(`Category "${dto.slug}" already exists`);
    return this.prisma.category.create({ data: dto });
  }

  async remove(slug: string) {
    const cat = await this.prisma.category.findUnique({ where: { slug } });
    if (!cat) throw new NotFoundException(`Category "${slug}" not found`);
    await this.prisma.category.delete({ where: { slug } });
    return { message: `Category "${slug}" deleted` };
  }
}
