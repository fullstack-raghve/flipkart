import { PrismaService } from '../prisma/prisma.service';
import { CategoriesService } from '../categories/categories.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsQueryDto, SearchQueryDto, PaginationDto } from './dto/products-query.dto';
export declare class ProductsService {
    private readonly prisma;
    private readonly categoriesService;
    constructor(prisma: PrismaService, categoriesService: CategoriesService);
    private toDto;
    findAll(query: ProductsQueryDto): Promise<{
        products: {
            id: any;
            title: any;
            description: any;
            price: any;
            discountPercentage: any;
            rating: any;
            stock: any;
            brand: any;
            category: any;
            thumbnail: any;
            images: any;
            reviews: any;
        }[];
        total: number;
        skip: number;
        limit: number;
    }>;
    search(query: SearchQueryDto): Promise<{
        products: {
            id: any;
            title: any;
            description: any;
            price: any;
            discountPercentage: any;
            rating: any;
            stock: any;
            brand: any;
            category: any;
            thumbnail: any;
            images: any;
            reviews: any;
        }[];
        total: number;
        skip: number;
        limit: number;
    }>;
    findByCategory(slug: string, query: PaginationDto): Promise<{
        products: {
            id: any;
            title: any;
            description: any;
            price: any;
            discountPercentage: any;
            rating: any;
            stock: any;
            brand: any;
            category: any;
            thumbnail: any;
            images: any;
            reviews: any;
        }[];
        total: number;
        skip: number;
        limit: number;
    }>;
    findOne(id: number): Promise<{
        id: any;
        title: any;
        description: any;
        price: any;
        discountPercentage: any;
        rating: any;
        stock: any;
        brand: any;
        category: any;
        thumbnail: any;
        images: any;
        reviews: any;
    }>;
    getCategories(): Promise<string[]>;
    create(dto: CreateProductDto): Promise<{
        id: any;
        title: any;
        description: any;
        price: any;
        discountPercentage: any;
        rating: any;
        stock: any;
        brand: any;
        category: any;
        thumbnail: any;
        images: any;
        reviews: any;
    }>;
    update(id: number, dto: UpdateProductDto): Promise<{
        id: any;
        title: any;
        description: any;
        price: any;
        discountPercentage: any;
        rating: any;
        stock: any;
        brand: any;
        category: any;
        thumbnail: any;
        images: any;
        reviews: any;
    }>;
    remove(id: number): Promise<{
        message: string;
        id: number;
    }>;
}
