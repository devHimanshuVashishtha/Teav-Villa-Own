import { IsOptional, IsString, IsBoolean, IsNumberString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class ProductFilterDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    origin?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @Type(() => Boolean)
    @IsBoolean()
    organic?: boolean;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    flavour?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumberString()
    limit?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    quality?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    caffeine?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    allergens?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    collections?: string;
}
