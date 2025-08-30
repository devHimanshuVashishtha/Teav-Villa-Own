import { StopIngestionRequest } from "aws-sdk/clients/appfabric";
import { IsMongoId, IsNumber, Min } from "class-validator";


export class UpdateCartDto {
    @IsMongoId()
    productId: string

    @IsNumber()
    @Min(1)
    quantity: number
}