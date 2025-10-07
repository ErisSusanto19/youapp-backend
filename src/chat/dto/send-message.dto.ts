import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class SendMessageDto {
    @ApiProperty({
        description: 'The MongoDB ObjectId of the user receiving the message.',
        example: '635f7b2b1d3e8a4a2d8b4567',
    })
    @IsString()
    @IsNotEmpty()
    recipientId: string;

    @ApiProperty({
        description: 'The text content of the message.',
        example: 'Hello, how are you?',
    })
    @IsString()
    @IsNotEmpty()
    text: string;
}