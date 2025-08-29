import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";



export type UserDocument = User & Document;
@Schema({ timestamps: true })
export class User {
    [x: string]: any;
    @Prop({ required: true })
    firstName: string;

    @Prop({ required: true })
    lastName: string;

    @Prop({ required: true })
    email: string;

    @Prop({ required: true })
    phoneNumber: string;

    @Prop({ required: true })
    password: string;

    @Prop()
    passwordResetOtp?: string;

    @Prop()
    passwordResetOtpExpires?: Date;

}

export const UserSchema = SchemaFactory.createForClass(User)