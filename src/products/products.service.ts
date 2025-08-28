import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './schema/product.schema';
import { throwError } from 'rxjs';


@Injectable()
export class ProductsService {
    findProducts(arg0: { origin: string | undefined; organic: boolean | undefined; limit: number; collections: string | undefined; quality: string | undefined; caffeine: String | undefined; allergens: String | undefined }) {
        throw new Error('Method not implemented.');
    }
    constructor(@InjectModel(Product.name)
    private readonly productModel: Model<Product>,) { }


    async create(createProductDto: CreateProductDto): Promise<Product> {
        const product = new this.productModel(createProductDto)
        return product.save()
    }



    async findProductsWithQuery(filters: { origin?: string; organic?: boolean; flavour?: string; limit?: number; collections?: string; quality?: string; caffeine?: String; allergens?: String }): Promise<Product[]> {
        const query: any = {};
        if (filters.origin) query.origin = filters.origin;
        if (filters.flavour) query.flavour = filters.flavour;
        if (typeof filters.organic === 'boolean') query.organic = filters.organic;
        if (filters.collections) query.collections = filters.collections;
        if (filters.quality) query.quality = filters.quality;
        if (filters.caffeine) query.caffeine = filters.caffeine;
        if (filters.allergens) query.allergens = filters.allergens;

        return this.productModel.find(query).limit(filters.limit ?? 20).exec();
    }




    async findAll(): Promise<Product[]> {
        const products = await this.productModel.find().exec();
        return products
    }




    async findLimitProduct(limit: number): Promise<Product[]> {
        return this.productModel.find().limit(limit).exec();
    }




    async updateProduct(id: string, updateProductDto: UpdateProductDto) {
        const productUpdate = await this.productModel.findByIdAndUpdate(id, updateProductDto, { new: true }).exec();
        if (!productUpdate) throw new NotFoundException('Product is not exist')
        return productUpdate
    }




    async removeProduct(id:string): Promise<Product> {
        const deleteProduct = await this.productModel.findByIdAndDelete(id).exec();
        if (!deleteProduct) throw new NotFoundException('Product is not Found')
        return deleteProduct
    }




    async getFilterValues() {
        const collections = await this.productModel.distinct('collections');
        const origins = await this.productModel.distinct('origin');
        const flavours = await this.productModel.distinct('flavour');
        const qualities = await this.productModel.distinct('quality');
        const caffeine = await this.productModel.distinct('caffeine');
        const allergens = await this.productModel.distinct('allergens');
        const organic = [true, false];

        return {
            Collections: collections,
            Origin: origins,
            Flavour: flavours,
            Quality: qualities,
            Caffeine: caffeine,
            Allergens: allergens,
            Organic: organic
        };
    }


    async findOneProduct(id: string): Promise<{ product: Product; suggestions: Product[] }> {
        const product = await this.productModel.findById(id).exec()
        if (!product) throw new NotFoundException("No product Found")
        const suggestions = await this.productModel.find({
            collections: product.collections,
            _id: { $ne: id }
        }).limit(6).exec()
        return { product, suggestions }
    }



}
