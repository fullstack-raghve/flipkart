import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoriesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        slug: string;
        name: string;
        image: string | null;
    }[]>;
    findAllSlugs(): Promise<string[]>;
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
