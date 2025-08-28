import { Body, Controller, Delete, Get, Param, Post, Put, UploadedFile, UseInterceptors } from '@nestjs/common';
import { CollectionsService } from './collections.service';
import { CreateCollectionDto } from './dto/create-collections.dto';
import { UpdateCollectionDto } from './dto/update-collections.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import cloudinary from 'src/products/config/cloudinary.config';
import { v4 as uuidv4 } from 'uuid';


@Controller('collections')
export class CollectionsController {
    constructor(private readonly collectionsService: CollectionsService) { }

    @Post()
    @UseInterceptors(FileInterceptor('image', { storage: multer.memoryStorage() }))
    async create(@Body() createCollectionDto: CreateCollectionDto,
        @UploadedFile() file?: Express.Multer.File
    ) {
        if (file) {
            const imageUrl = await new Promise<string>((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: 'collections', public_id: uuidv4()
                    }, (error, result) => {
                        if (error) return reject(error)
                        resolve(result!.secure_url)
                    },
                );
                uploadStream.end(file.buffer)
            })
            createCollectionDto.image = imageUrl
        }
        return this.collectionsService.create(createCollectionDto);
    }

    @Get()
    findAll() {
        return this.collectionsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.collectionsService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateCollectionDto) {
        return this.collectionsService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.collectionsService.remove(id);
    }
}
