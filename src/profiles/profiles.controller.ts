import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from 'src/users/schemas/user.schema';

@Controller('api')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) {}

    @UseGuards(JwtAuthGuard)
    @Post('createProfile')
    create(@GetUser() user: User, @Body() createProfileDto: CreateProfileDto) {
        return this.profilesService.create(user, createProfileDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('getProfile')
    getProfile(@GetUser() user: User,) {
        return this.profilesService.findByUserId(user._id.toString());
    }
}
