import { IsEmail, IsNumberString, IsString, IsStrongPassword, Length } from "class-validator";

export class ResetPasswordDto {
    @IsEmail({}, { message: 'Email must be valid' })
    email: string;
    @IsNumberString()
    @Length(6, 6, { message: 'Otp must be 6 digit' })
    otp: string;


    @IsString()
    @IsStrongPassword({
        minLength: 6,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
    }, { message: 'Password too weak. Must include uppercase, lowercase, number, and symbol.' })
    newPassword: string;
}
