import { IsArray, IsNotEmpty, IsString, ValidateNested, IsNumber } from "class-validator";
import { Type } from "class-transformer";

class OrderItemDto {
  @IsString()
  @IsNotEmpty()
  product: string;  

  @IsNumber()
  @IsNotEmpty()
  quantity: number;
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  paymentMethod: string;
}
