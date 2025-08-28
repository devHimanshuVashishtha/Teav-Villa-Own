import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;


@Schema({ timestamps: true })
export class Product {
    @Prop()
    image: string;

    @Prop({ required: true })
    name: string;

    @Prop()
    description: string;

    @Prop({ required: true })
    price: number;

    @Prop({ default: "0g" })
    weight: string;

    @Prop()
    collections: string

    @Prop()
    origin: string

    @Prop()
    flavour: string

    @Prop()
    quality: string

    @Prop()
    caffeine: String

    @Prop()
    allergens: String

    @Prop()
    organic: Boolean

}

export const ProductSchema = SchemaFactory.createForClass(Product);
