import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService,
        private readonly mailerService: MailerService
    ) { }

    generateToken(user: any) {
        const payload = { email: user.email, sub: user.email };
        return this.jwtService.sign(payload);
    }

    async register(registerDto: RegisterDto) {
        const { password, confirmPassword, ...rest } = registerDto;


        if (password !== confirmPassword) {
            throw new BadRequestException('Password and confirm password do not match');
        }


        const hashedPassword = await bcrypt.hash(password, 10);


        return this.userService.create({
            ...rest,
            password: hashedPassword
        });
    }


    async login(loginDto: LoginDto) {
        const user = await this.userService.findByEmail(loginDto.email)
        if (!user) throw new UnauthorizedException('User Not Found ')

        const isValidPassword = await bcrypt.compare(loginDto.password, user.password)
        if (!isValidPassword) throw new UnauthorizedException("Wrong Password Provided")

        const payload = { sub: user._id.toString(), email: user.email };
        const token = this.jwtService.sign(payload);
        return { accessToken: token, user: { id: user._id, name: user.name, email: user.email } };

    }

    async forgotPassword(email: string) {
        const user = await this.userService.findByEmail(email)
        if (!user) throw new NotFoundException("User not Found")
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.passwordResetOtp = otp
        user.passwordResetOtpExpires = new Date(Date.now() + 10 * 60 * 1000)
        await user.save()
        await this.mailerService.sendMail({
            to: email,
            subject: 'Your OTP for Password Reset',
            html: `
        <p>Hello ${user.name},</p>
        <p>Your OTP for password reset is: <b>${otp}</b></p>
        <p>This OTP will expire in 10 minutes.</p>
      `,
        });
        return { message: 'Otp send to Register Email', otp };

    }

    async resetPassword(email: string, otp: string, newPassword: string) {
        const user = await this.userService.findByEmail(email);
        if (!user) throw new BadRequestException('User not found');

        if (!user.passwordResetOtp || user.passwordResetOtp !== otp)
            throw new BadRequestException('Invalid OTP');

        if (!user.passwordResetOtpExpires || user.passwordResetOtpExpires < new Date())
            throw new BadRequestException('OTP expired');


        const hashed = await bcrypt.hash(newPassword, 10);
        user.password = hashed;


        user.passwordResetOtp = undefined;
        user.passwordResetOtpExpires = undefined;

        await user.save();

        return { message: 'Password reset successful' };
    }

}
