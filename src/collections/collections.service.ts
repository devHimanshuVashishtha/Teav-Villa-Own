import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collection, CollectionDocument } from './schema/collections.schema';
import { CreateCollectionDto } from './dto/create-collections.dto';
import { UpdateCollectionDto } from './dto/update-collections.dto';

@Injectable()
export class CollectionsService {
    constructor(@InjectModel(Collection.name) private collectionModel: Model<CollectionDocument>) { }

    async create(dto: CreateCollectionDto): Promise<Collection> {
        const collection = new this.collectionModel(dto);
        return collection.save();
    }

    async findAll(): Promise<Collection[]> {
        return this.collectionModel.find().exec();
    }

    async findOne(id: string): Promise<Collection> {
        const collection = await this.collectionModel.findById(id);
        if (!collection) throw new NotFoundException(`Collection ${id} not found`);
        return collection;
    }

    async update(id: string, dto: UpdateCollectionDto): Promise<Collection> {
        const updated = await this.collectionModel.findByIdAndUpdate(id, dto, { new: true });
        if (!updated) throw new NotFoundException(`Collection ${id} not found`);
        return updated;
    }

    async remove(id: string): Promise<Collection> {
        const deleted = await this.collectionModel.findByIdAndDelete(id);
        if (!deleted) throw new NotFoundException(`Collection ${id} not found`);
        return deleted;
    }
}
