import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Profile } from './schemas/profile.schema';
import { User } from 'src/users/schemas/user.schema';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { getHoroscope } from 'src/common/helpers/horoscope.helper';
import { getChineseZodiac } from 'src/common/helpers/shio.helper';


@Injectable()
export class ProfilesService {
    constructor(
        @InjectModel(Profile.name) private profileModel: Model<Profile>,
    ) {}

    async create(user: User, createProfileDto: CreateProfileDto): Promise<Profile> {
        const dateOfBirth = createProfileDto.dateOfBirth;
        const horoscope = getHoroscope(dateOfBirth);
        const zodiac = getChineseZodiac(dateOfBirth);

        const newProfile = new this.profileModel({
            ...createProfileDto,
            userId: user._id,
            horoscope,
            zodiac
        });
        return newProfile.save();
    }
    
    async findByUserId(userId: string): Promise<Profile | null> {
        const profile = this.profileModel.findOne({ userId }).exec();

        if(!profile) return null;

        return profile;
    }

    async update(userId: string, updateProfileDto: UpdateProfileDto): Promise<Profile> {
        const profileToUpdate = { ...updateProfileDto };

        if (profileToUpdate.dateOfBirth) {
            const dateOfBirth = profileToUpdate.dateOfBirth;
            profileToUpdate['horoscope'] = getHoroscope(dateOfBirth);
            profileToUpdate['zodiac'] = getChineseZodiac(dateOfBirth);
        }

        const updatedProfile = await this.profileModel.findOneAndUpdate(
            { userId },
            { $set: updateProfileDto },
            { new: true },
        ).exec();

        if (!updatedProfile) {
            throw new NotFoundException('Profile not found');
        }
        return updatedProfile;
    }
}
