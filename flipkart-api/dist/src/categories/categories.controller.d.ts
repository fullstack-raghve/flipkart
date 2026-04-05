import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        slug: string;
        name: string;
        image: string | null;
    }[]>;
    create(dto: CreateCategoryDto): Promise<{
        slug: string;
        name: string;
        id: number;
        image: string | null;
        createdAt: Date;
    }>;
    remove(slug: string): Promise<{
        message: string;
    }>;
}
