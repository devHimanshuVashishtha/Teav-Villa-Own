import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";



export type BlogDocument  = Blog & Document;
@Schema({timestamps:true})
export class Blog{
    @Prop({required:true})
    image:string

    @Prop({required:true})
    title:string

    @Prop()
    content:string

    @Prop({default:'Annoymous'})
    author:string

}

export const BlogSchema = SchemaFactory.createForClass(Blog)