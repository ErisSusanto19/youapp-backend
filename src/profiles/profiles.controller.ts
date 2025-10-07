import { Body, Controller, Get, Patch, Post, Put, Request, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from 'src/users/schemas/user.schema';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ProfileEntity } from './entites/profile.entity';

@ApiTags('Profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) {}

    @Post('createProfile')
    @ApiOperation({ summary: 'Create a user profile' })
    @ApiResponse({ status: 201, description: 'Profile created successfully.', type: ProfileEntity })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    create(@GetUser() user: User, @Body() createProfileDto: CreateProfileDto) {
        return this.profilesService.create(user, createProfileDto);
    }

    @Get('getProfile')
    @ApiOperation({ summary: 'Get the user profile, or basic user info if no profile exists' })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    getProfile(@GetUser() user: User,) {
        const profile = this.profilesService.findByUserId(user._id.toString());

        if (profile) {
            return profile;
        }

        return {
            hasProfile: false,
            email: user.email,
            username: user.username,
        };
    }

    @Put('updateProfile')
    @ApiOperation({ summary: 'Update the user profile' })
    @ApiOperation({ summary: 'Update the user profile' })
    @ApiResponse({ status: 200, description: 'Profile updated successfully.', type: ProfileEntity })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    @ApiResponse({ status: 404, description: 'Profile not found.' })
    update(@GetUser() user: User, @Body() updateProfileDto: UpdateProfileDto) {
        return this.profilesService.update(user._id.toString(), updateProfileDto);
    }
}
