export declare class PaginationDto {
    limit?: number;
    skip?: number;
}
export declare class ProductsQueryDto extends PaginationDto {
    sortBy?: string;
    order?: 'asc' | 'desc';
}
export declare class SearchQueryDto extends PaginationDto {
    q?: string;
}
