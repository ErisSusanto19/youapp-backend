import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import * as bcrypt from 'bcryptjs';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}

    async register(registerUserDto: RegisterUserDto) {
        const existingUser = await this.usersService.findOneByUsername(registerUserDto.username);
            if (existingUser) {
            throw new ConflictException('Username already exists');
        }

        const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);

        return this.usersService.create({
            ...registerUserDto,
            password: hashedPassword,
        });
    }

    async login(loginUserDto: LoginUserDto) {
        const user = await this.usersService.findOneByUsername(loginUserDto.username);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordMatching = await bcrypt.compare(
            loginUserDto.password,
            user.password,
        );

        if (!isPasswordMatching) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { username: user.username, sub: user._id.toString() };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
