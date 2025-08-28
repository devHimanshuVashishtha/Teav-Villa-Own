import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCollectionDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    image: string;

    @IsOptional()
    @IsString()
    description?: string;
}
