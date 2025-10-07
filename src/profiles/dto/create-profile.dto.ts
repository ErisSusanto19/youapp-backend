import { Type } from "class-transformer";
import { IsArray, IsDate, IsNotEmpty, IsString } from "class-validator";

export class CreateProfileDto {
    @IsString()
    @IsNotEmpty()
    displayName: string;

    @IsString()
    @IsNotEmpty()
    gender: string;

    @IsDate()
    @Type(() => Date)
    @IsNotEmpty()
    dateOfBirth: Date;

    @IsArray()
    @IsString({ each: true })
    interests: string[];
}