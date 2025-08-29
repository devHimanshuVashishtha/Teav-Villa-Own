import { PartialType } from "@nestjs/mapped-types";
import { CreateOrderDto } from "./create-order.dto";
import { IsIn, IsOptional, IsString } from "class-validator";

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
    @IsOptional()
    @IsString()
    @IsIn(["pending", "paid", "shipped", "delivered", "cancelled"])
    status?: string;
}
