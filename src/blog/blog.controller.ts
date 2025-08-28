import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { BlogService } from './blog.service';
import { FileInterceptor } from '@nestjs/platform-express';
import * as multer from 'multer';
import { CreateBlogDto } from './dto/create-blog.dto';
import cloudinary from 'src/products/config/cloudinary.config';
import { v4 as uuidv4 } from 'uuid';
import { UpdateBlogDto } from './dto/update-blog.dto';




@Controller('blog')
export class BlogController {
    constructor(private readonly blogService: BlogService) { }

    @Post()
    @UseInterceptors(FileInterceptor('image', { storage: multer.memoryStorage() }))
    async create(
        @Body() createBlogDto: CreateBlogDto,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        // if (file && !['image/jpeg', 'image/png'].includes(file.mimetype)) {
        //     throw new BadRequestException('Only JPG/PNG images are allowed');
        // }
        if (file) {
            const imageUrl = await new Promise<string>((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream({
                    folder: 'blog', public_id: uuidv4()
                }, (error, result) => {
                    if (error) return reject(error);
                    resolve(result!.secure_url);
                },);
                uploadStream.end(file.buffer)
            })
            createBlogDto.image = imageUrl
        }
        return this.blogService.create(createBlogDto)
    }

    @Get()
    findAll(@Query('limit') limit?: number) {
        if (limit) return this.blogService.findLimitedBlog(Number(limit))
        return this.blogService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        const blog = await this.blogService.findOne(id);
        if (!blog) throw new NotFoundException('Blog not found');
        return blog;
    }

    @Put(':id')
    updataBlog(@Param("id") id: string, @Body() updateBlogDto: UpdateBlogDto) {
        if (!id) throw new NotFoundException('Id is not Provided')
        return this.blogService.updataBlog(id, updateBlogDto)
    }

    @Delete(':id')
    removeBlog(@Param("id") id: string) {
        if (!id) throw new NotFoundException('Id not Found')
        return this.blogService.removeBlog(id)
    }


}
