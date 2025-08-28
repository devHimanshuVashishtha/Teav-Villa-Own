import { IsOptional, IsString, MaxLength, MinLength } from "class-validator"

export class CreateBlogDto {
    @IsOptional()
    image?: string

    @IsString()
    @MinLength(5, { message: 'title should have min length of 5 ' })
    @MaxLength(100, { message: "Maximum length of Title is 100" })
    title: string

    @IsString()
    @MinLength(10, { message: 'Content length should more than 10' })
    content: string

    @IsString()
    @IsOptional()
    author?: string
}
