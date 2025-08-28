import { IsString, IsStrongPassword } from "class-validator";


export class LoginDto {
    @IsString()
    email: string;

    @IsString()
    @IsStrongPassword()
    password: string
}