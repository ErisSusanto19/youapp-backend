import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsDate, IsNotEmpty, IsString } from "class-validator";

export class CreateProfileDto {
    @ApiProperty({
        description: "The user's full display name.",
        example: 'John Doe',
    })
    @IsString()
    @IsNotEmpty()
    displayName: string;

    @ApiProperty({
        description: "The user's gender.",
        enum: ['male', 'female', 'other'],
        example: 'male',
    })
    @IsString()
    @IsNotEmpty()
    gender: string;

    @ApiProperty({
        description: "The user's date of birth in ISO format (YYYY-MM-DD).",
        example: '1995-04-10',
    })
    @IsDate()
    @Type(() => Date)
    @IsNotEmpty()
    dateOfBirth: Date;


    @ApiProperty({
        description: 'A list of the user interests.',
        type: [String],
        example: ['coding', 'music', 'hiking'],
    })
    @IsArray()
    @IsString({ each: true })
    interests: string[];
}