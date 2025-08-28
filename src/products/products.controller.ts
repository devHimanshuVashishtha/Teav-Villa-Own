import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import cloudinary from './config/cloudinary.config';
import * as multer from 'multer';
import { v4 as uuidv4 } from 'uuid';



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
    async findProductsWithQuery(
        @Query('origin') origin?: string,
        @Query('organic') organic?: string,
        @Query('flavour') flavour?: string,
        @Query('limit') limit?: string,
        @Query('quality') quality?: string,
        @Query('caffeine') caffeine?: string,
        @Query('allergens') allergens?: string,
        @Query('collections') collections?: string

    ) {
        const filters: any = {};

        if (origin) filters.origin = origin;
        if (flavour) filters.flavour = flavour;
        if (organic !== undefined) filters.organic = organic === 'true';
        if (quality) filters.quality = quality;
        if (caffeine) filters.caffeine = caffeine;
        if (allergens) filters.allergens = allergens;
        if (collections) filters.collections = collections
        const result = await this.productService.findProductsWithQuery({
            ...filters,
            limit: limit ? Number(limit) : undefined,
        });
        if (!result || result.length === 0) {
            throw new NotFoundException("No product found with this query")
        }
        return result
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
