import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Profile } from './schemas/profile.schema';
import { User } from 'src/users/schemas/user.schema';
import { CreateProfileDto } from './dto/create-profile.dto';

@Injectable()
export class ProfilesService {
    constructor(
        @InjectModel(Profile.name) private profileModel: Model<Profile>,
    ) {}

    async create(user: User, createProfileDto: CreateProfileDto): Promise<Profile> {
        const zodiac = this.getHoroscope(createProfileDto.dateOfBirth);
        const newProfile = new this.profileModel({
            ...createProfileDto,
            userId: user._id,
            zodiac,
        });
        return newProfile.save();
    }
    
    async findByUserId(userId: string): Promise<Profile | null> {
        return this.profileModel.findOne({ userId }).exec();
    }

    private getHoroscope = (date: string | Date): string => {
        const birthDate = new Date(date);
        const day = birthDate.getDate();
        const month = birthDate.getMonth() + 1;

        const signDates = [
            {sign: "Aries", start: [3, 21], end: [4, 19]},
            {sign: "Taurus", start: [4, 20], end: [5, 20]},
            {sign: "Gemini", start: [5, 21], end: [6, 21]},
            {sign: "Cancer", start: [6, 22], end: [7, 22]},
            {sign: "Leo", start: [7, 23], end: [8, 22]},
            {sign: "Virgo", start: [8, 23], end: [9, 22]},
            {sign: "Libra", start: [9, 23], end: [10, 23]},
            {sign: "Scorpius", start: [10, 24], end: [11, 21]},
            {sign: "Sagittarius", start: [11, 22], end: [12, 21]},
            {sign: "Capricornus", start: [12, 22], end: [1, 19]},
            {sign: "Aquarius", start: [1, 20], end: [2, 18]},
            {sign: "Pisces", start: [2, 19], end: [3, 20]},
        ]

        for(const item of signDates){
            if((month === item.start[0] && day >= item.start[1]) || (month === item.end[0] && day <= item.end[1])){
                return item.sign;
            }
        }

        return "Unknown";
    }
}
