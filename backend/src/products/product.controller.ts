import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
    ParseUUIDPipe, UseInterceptors, UploadedFile, Query,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import {FileInterceptor} from "@nestjs/platform-express";
import { diskStorage } from 'multer';
import {extname, join} from 'path';
import {unlink} from 'fs';
import {PaginationDto} from "./dto/pagination.dto";

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Post()
    async create(@Body() createProductDto: CreateProductDto): Promise<Product> {
        return this.productService.create(createProductDto);
    }

    @Get()
    async findAll(@Query() paginationDto: PaginationDto) {
        return this.productService.findAll(paginationDto);
    }

    @Get(':id')
    async findOne(
        @Param('id', ParseUUIDPipe) id: string
    ): Promise<Product> {
        return this.productService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateProductDto: UpdateProductDto
    ): Promise<Product> {
        return this.productService.update(id, updateProductDto);
    }

    @Delete(':id')
    async remove(
        @Param('id', ParseUUIDPipe) id: string
    ): Promise<void> {
        return this.productService.remove(id);
    }

    @Post(':id/upload')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads/products',
                filename: (req, file, callback) => {
                    const uniqueSuffix = `${Date.now()}${extname(file.originalname)}`;
                    callback(null, `${req.params.id}-${uniqueSuffix}`);
                },
            }),
        }),
    )
    async uploadFile(
        @Param('id', ParseUUIDPipe) id: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        const imageUrl = `/uploads/products/${file.filename}`;
        await this.productService.update(id, { image: imageUrl });
        return { imageUrl };
    }
    
    @Delete(':id/upload')
    async removeImage(
        @Param('id', ParseUUIDPipe) id: string,
    ) {
        const product = await this.productService.findOne(id);

        if (product.image) {
            const filePath = join(process.cwd(), product.image);
            try {
                await unlink(filePath, () => {});
            } catch (err) {
                console.error(`Failed to delete image: ${filePath}`, err);
            }
        }
        return this.productService.update(id, { image: "" });
    }
}