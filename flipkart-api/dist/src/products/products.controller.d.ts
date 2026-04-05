import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDto, ProductsQueryDto, SearchQueryDto } from './dto/products-query.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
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
    getCategories(): Promise<string[]>;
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
