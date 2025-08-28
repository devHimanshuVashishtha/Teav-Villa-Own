import { Type } from "class-transformer";
import { IsBoolean, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto {
    @IsOptional()
    image?: string

    @IsString()
    readonly name: string;

    @IsString()
    readonly description?: string;


    @Type(() => Number)
    @IsNumber()
    readonly price: number;

    @IsString()
    readonly weight?: string

    @IsString()
    collections: string;

    @IsString()
    origin: string;

    @IsString()
    flavour: string;
    
    @IsString()
    quality: string;
    
    @IsString()
    caffeine: string;
    
    @IsString()
    allergens: string;

    @Type(() => Boolean)
    @IsBoolean()
    organic: Boolean;
}
