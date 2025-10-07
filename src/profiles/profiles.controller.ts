import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('api')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) {}

    @UseGuards(JwtAuthGuard)
    @Post('createProfile')
    create(@Request() req, @Body() createProfileDto: CreateProfileDto) {
        return this.profilesService.create(req.user, createProfileDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('getProfile')
    getProfile(@Request() req) {
        return this.profilesService.findByUserId(req.user._id);
    }
}
