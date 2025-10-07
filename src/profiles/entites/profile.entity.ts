import { ApiProperty } from '@nestjs/swagger';

export class ProfileEntity {
    @ApiProperty({ example: '635f7b2b1d3e8a4a2d8b4567' })
    _id: string;
    
    @ApiProperty({ example: '635f7b2b1d3e8a4a2d8b4abc' })
    userId: string;
    
    @ApiProperty({ example: 'John Doe' })
    displayName: string;
    
    @ApiProperty({ example: null, required: false })
    avatarUrl?: string;

    @ApiProperty({ example: '1995-04-10T00:00:00.000Z' })
    dateOfBirth: Date;
    
    @ApiProperty({ example: 'male', enum: ['male', 'female', 'other'] })
    gender: string;
    
    @ApiProperty({ example: 'Aries' })
    horoscope: string;
    
    @ApiProperty({ example: 'Pig' })
    zodiac: string;
    
    @ApiProperty({ type: [String], example: ['coding', 'music'] })
    interests: string[];
}

export class BasicProfileInfoEntity {
    @ApiProperty({ example: false })
    hasProfile: boolean;

    @ApiProperty({ example: 'user@example.com' })
    email: string;

    @ApiProperty({ example: 'testuser' })
    username: string;
}