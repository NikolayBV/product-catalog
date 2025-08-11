import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {PaginationDto} from "./dto/pagination.dto";

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
    ) {}

    async create(createProductDto: CreateProductDto): Promise<Product> {
        const product = this.productRepository.create(createProductDto);
        return this.productRepository.save(product);
    }

    async findAll(paginationDto: PaginationDto): Promise<{ data: Product[]; count: number }> {
        const page = paginationDto.page ?? 1;
        const limit = paginationDto.limit ?? 12;
        const sortBy = paginationDto.sortBy ?? 'name';
        const sortOrder = paginationDto.sortOrder ?? 'ASC';

        const queryBuilder = this.productRepository.createQueryBuilder('product');

        if (paginationDto.search) {
            queryBuilder.where('product.name LIKE :search', { search: `%${paginationDto.search}%` });
        }

        if (paginationDto.minPrice !== undefined) {
            queryBuilder.andWhere('product.price >= :minPrice', { minPrice: paginationDto.minPrice });
        }

        if (paginationDto.maxPrice !== undefined) {
            queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice: paginationDto.maxPrice });
        }
        
        const allowedSortFields = ['name', 'price', 'createdAt'];
        const validatedSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'name';
        const validatedSortOrder = sortOrder === 'DESC' ? 'DESC' : 'ASC';

        const [data, count] = await queryBuilder
            .orderBy(`product.${validatedSortBy}`, validatedSortOrder)
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();

        return { data, count };
    }
    
    async findOne(id: string): Promise<Product> {
        const product = await this.productRepository.findOne({ where: { id } });
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
        const product = await this.findOne(id);
        this.productRepository.merge(product, updateProductDto);
        return this.productRepository.save(product);
    }

    async remove(id: string): Promise<void> {
        const result = await this.productRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
    }
}