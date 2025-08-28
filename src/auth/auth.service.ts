import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async register(registerDto: RegisterDto) {
        const hashedPassword = await bcrypt.hash(registerDto.password, 10)
        return this.userService.create({
            ...registerDto, password: hashedPassword
        })
    }

    async login(loginDto: LoginDto) {
        const user = await this.userService.findByEmail(loginDto.email)
        if (!user) throw new UnauthorizedException('User Not Found ')

        const isValidPassword = await bcrypt.compare(loginDto.password, user.password)
        if (!isValidPassword) throw new UnauthorizedException("Wrong Password Provided")

        const payload = { id: user._id, email: user.email }
        const token = this.jwtService.sign(payload)

        return { accessToken: token, user: { id: user._id, name: user.name, email: user.email } }
    }
}
