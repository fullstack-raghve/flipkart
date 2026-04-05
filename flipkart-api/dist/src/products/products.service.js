"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const categories_service_1 = require("../categories/categories.service");
const SORTABLE_FIELDS = new Set(['title', 'price', 'rating', 'stock', 'discountPercentage']);
let ProductsService = class ProductsService {
    prisma;
    categoriesService;
    constructor(prisma, categoriesService) {
        this.prisma = prisma;
        this.categoriesService = categoriesService;
    }
    toDto(p) {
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
    async findAll(query) {
        const { limit = 20, skip = 0, sortBy, order = 'asc' } = query;
        const orderBy = sortBy && SORTABLE_FIELDS.has(sortBy) ? { [sortBy]: order } : { id: 'asc' };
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
    async search(query) {
        const { q = '', limit = 20, skip = 0 } = query;
        const where = q
            ? {
                OR: [
                    { title: { contains: q, mode: 'insensitive' } },
                    { description: { contains: q, mode: 'insensitive' } },
                    { brand: { contains: q, mode: 'insensitive' } },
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
    async findByCategory(slug, query) {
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
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: { reviews: true },
        });
        if (!product)
            throw new common_1.NotFoundException(`Product #${id} not found`);
        return this.toDto(product);
    }
    async getCategories() {
        return this.categoriesService.findAllSlugs();
    }
    async create(dto) {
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
    async update(id, dto) {
        await this.findOne(id);
        const { categorySlug, ...rest } = dto;
        const data = { ...rest };
        if (categorySlug)
            data.category = { connect: { slug: categorySlug } };
        const product = await this.prisma.product.update({
            where: { id },
            data,
            include: { reviews: true },
        });
        return this.toDto(product);
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.product.delete({ where: { id } });
        return { message: `Product #${id} deleted`, id };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        categories_service_1.CategoriesService])
], ProductsService);
//# sourceMappingURL=products.service.js.map