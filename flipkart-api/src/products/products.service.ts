import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CategoriesService } from '../categories/categories.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsQueryDto, SearchQueryDto, PaginationDto } from './dto/products-query.dto';

const SORTABLE_FIELDS = new Set(['title', 'price', 'rating', 'stock', 'discountPercentage']);

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly categoriesService: CategoriesService,
  ) {}

  private toDto(p: any) {
    return {
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      discountPercentage: p.discountPercentage,
      rating: p.rating,
      stock: p.stock,
      brand: p.brand ?? '',
      category: p.categorySlug,
      thumbnail: p.thumbnail,
      images: p.images,
      reviews: p.reviews ?? [],
    };
  }

  async findAll(query: ProductsQueryDto) {
    const { limit = 20, skip = 0, sortBy, order = 'asc' } = query;
    const orderBy = sortBy && SORTABLE_FIELDS.has(sortBy) ? { [sortBy]: order } : { id: 'asc' as const };

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        take: Number(limit),
        skip: Number(skip),
        orderBy,
        include: { reviews: true },
      }),
      this.prisma.product.count(),
    ]);

    return { products: products.map(this.toDto), total, skip: Number(skip), limit: Number(limit) };
  }

  async search(query: SearchQueryDto) {
    const { q = '', limit = 20, skip = 0 } = query;
    const where = q
      ? {
          OR: [
            { title: { contains: q, mode: 'insensitive' as const } },
            { description: { contains: q, mode: 'insensitive' as const } },
            { brand: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        take: Number(limit),
        skip: Number(skip),
        include: { reviews: true },
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products: products.map(this.toDto), total, skip: Number(skip), limit: Number(limit) };
  }

  async findByCategory(slug: string, query: PaginationDto) {
    const { limit = 20, skip = 0 } = query;
    const where = { categorySlug: slug };

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        take: Number(limit),
        skip: Number(skip),
        include: { reviews: true },
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products: products.map(this.toDto), total, skip: Number(skip), limit: Number(limit) };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { reviews: true },
    });
    if (!product) throw new NotFoundException(`Product #${id} not found`);
    return this.toDto(product);
  }

  async getCategories(): Promise<string[]> {
    return this.categoriesService.findAllSlugs();
  }

  async create(dto: CreateProductDto) {
    const { categorySlug, ...rest } = dto;
    const product = await this.prisma.product.create({
      data: {
        ...rest,
        description: rest.description ?? '',
        thumbnail: rest.thumbnail ?? '',
        images: rest.images ?? [],
        discountPercentage: rest.discountPercentage ?? 0,
        stock: rest.stock ?? 0,
        category: { connect: { slug: categorySlug } },
      },
      include: { reviews: true },
    });
    return this.toDto(product);
  }

  async update(id: number, dto: UpdateProductDto) {
    await this.findOne(id);
    const { categorySlug, ...rest } = dto;
    const data: any = { ...rest };
    if (categorySlug) data.category = { connect: { slug: categorySlug } };

    const product = await this.prisma.product.update({
      where: { id },
      data,
      include: { reviews: true },
    });
    return this.toDto(product);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.product.delete({ where: { id } });
    return { message: `Product #${id} deleted`, id };
  }
}
