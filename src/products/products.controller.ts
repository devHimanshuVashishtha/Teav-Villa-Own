import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import cloudinary from './config/cloudinary.config';
import * as multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { ProductFilterDto } from './dto/filter-product.dto';



@Controller('products')
export class ProductsController {
    constructor(private readonly productService: ProductsService) { }

    @Post()
    @UseInterceptors(FileInterceptor('image', { storage: multer.memoryStorage() }))
    async create(
        @Body() createProductDto: CreateProductDto,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        if (file) {
            const imageUrl = await new Promise<string>((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    { folder: 'products', public_id: uuidv4() },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result!.secure_url);
                    },
                );
                uploadStream.end(file.buffer);
            });

            createProductDto.image = imageUrl;
        }

        return this.productService.create(createProductDto);
    }

    @Get()
    async findProductsWithQuery(@Query() filterDto: ProductFilterDto, @Query() query: any) {
        const filters: any = {};

        if (filterDto.origin) filters.origin = filterDto.origin;
        if (filterDto.flavour) filters.flavour = filterDto.flavour;
        if (filterDto.organic !== undefined) filters.organic = filterDto.organic;
        if (query.organic !== undefined) {
            filters.organic = query.organic === 'true';
        }
        if (filterDto.quality) filters.quality = filterDto.quality;
        if (filterDto.caffeine) filters.caffeine = filterDto.caffeine;
        if (filterDto.allergens) filters.allergens = filterDto.allergens;
        if (filterDto.collections) filters.collections = filterDto.collections;

        const result = await this.productService.findProductsWithQuery({
            ...filters,
            limit: filterDto.limit ? Number(filterDto.limit) : undefined,
        });

        if (!result || result.length === 0) {
            throw new NotFoundException("No product found with this query")
        }
        return result;
    }

    @Put(':id')
    updateProduct(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
        if (!id) throw new NotFoundException("id not provided")
        return this.productService.updateProduct(id, updateProductDto)
    }

    @Delete(':id')
    removeProduct(@Param("id") id: string) {
        if (!id) throw new NotFoundException("id not provided")
        return this.productService.removeProduct(id)

    }


    @Get('filters')
    async getFilters() {
        return this.productService.getFilterValues();
    }
    @Get('all')
    async findAllProducts() {
        const products = await this.productService.findAll();
        if (!products || products.length === 0) {
            throw new NotFoundException('No products found');
        }
        return products;
    }

    @Get(':id')
    async findOneProduct(@Param('id') id: string) {
        return this.productService.findOneProduct(id)

    }




}
