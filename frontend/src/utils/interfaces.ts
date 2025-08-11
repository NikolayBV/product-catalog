export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    salePrice: number | null;
    sku: string;
    image: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface ProductsResponse {
    data: Product[];
    count: number;
}

export interface ProductFilterParams {
    page?: number;
    limit?: number;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}