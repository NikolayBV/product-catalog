import { IsOptional, IsNumber, IsString, IsIn } from 'class-validator';

export class PaginationDto {
    @IsOptional()
    @IsNumber()
    page?: number = 1;

    @IsOptional() 
    @IsNumber()
    limit?: number = 12;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @IsNumber()
    minPrice?: number;

    @IsOptional()
    @IsNumber()
    maxPrice?: number;

    @IsOptional()
    @IsString()
    @IsIn(['name', 'price', 'createdAt'])
    sortBy?: string = 'name';

    @IsOptional()
    @IsString()
    @IsIn(['ASC', 'DESC'])
    sortOrder?: 'ASC' | 'DESC' = 'ASC';
}