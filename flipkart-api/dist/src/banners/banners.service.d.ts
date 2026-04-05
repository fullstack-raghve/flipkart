import { PrismaService } from '../prisma/prisma.service';
import { CreateHeroBannerDto } from './dto/create-hero-banner.dto';
import { UpdateHeroBannerDto } from './dto/update-hero-banner.dto';
export declare class BannersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        title: string;
        subtitle: string;
        image: string;
        ctaText: string | null;
        ctaLink: string | null;
        isActive: boolean;
        sortOrder: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findActive(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        title: string;
        subtitle: string;
        image: string;
        ctaText: string | null;
        ctaLink: string | null;
        isActive: boolean;
        sortOrder: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        title: string;
        subtitle: string;
        image: string;
        ctaText: string | null;
        ctaLink: string | null;
        isActive: boolean;
        sortOrder: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateHeroBannerDto): import("@prisma/client").Prisma.Prisma__HeroBannerClient<{
        id: number;
        title: string;
        subtitle: string;
        image: string;
        ctaText: string | null;
        ctaLink: string | null;
        isActive: boolean;
        sortOrder: number;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, dto: UpdateHeroBannerDto): Promise<{
        id: number;
        title: string;
        subtitle: string;
        image: string;
        ctaText: string | null;
        ctaLink: string | null;
        isActive: boolean;
        sortOrder: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number): Promise<{
        message: string;
        id: number;
    }>;
}
