import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from './schema/blog.schema';
import { Model } from 'mongoose';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogService {
    constructor(@InjectModel(Blog.name)
    private readonly blogModel: Model<Blog>,) { }



    async create(createBlogDto: CreateBlogDto): Promise<Blog> {
        try {
            const blog = new this.blogModel(createBlogDto)
            return blog.save()
        } catch (error) {
            throw new BadRequestException("Blog Not Creates Error while creating Blog", error)
        }

    }

    async findAll(): Promise<Blog[]> {
        try {
            const blogs = this.blogModel.find().exec()
            return blogs

        } catch (error) {
            throw new BadRequestException("Error While Finding all the Blogs")

        }


    }

    async findLimitedBlog(limit: number): Promise<Blog[]> {
        try {
            if (limit === 0) { throw new BadRequestException("Limit should be grater than 0") }
            const blog = this.blogModel.find().limit(limit).exec()
            return blog
        } catch (error) {
            throw new BadRequestException("Error while finding Blog")
        }

    }

    async findOne(id: string): Promise<Blog> {
        const blog = await this.blogModel.findById(id).exec();
        if (!blog) {
            throw new NotFoundException('Blog not found');
        }
        return blog;
    }

    async updataBlog(id: string, updateBlogDto: UpdateBlogDto) {
        if (!id) throw new BadRequestException("Id is not provided")
        try {
            const updatedBlog = this.blogModel.findByIdAndUpdate(id, updateBlogDto)
            if (!updatedBlog) throw new NotFoundException("Blog is not Present")
            return updatedBlog

        } catch (error) {


        }

    }

    async removeBlog(id: string) {
        try {
            if (!id) throw new BadRequestException("Id is not provided")
            const deletedBlog = this.blogModel.findByIdAndDelete(id)
            if (!deletedBlog) throw new NotFoundException('No BLog is FOund with give id')
            return (deletedBlog)
        } catch (error) {
            throw new BadRequestException("Error While updating the data")
        }

    }
}
