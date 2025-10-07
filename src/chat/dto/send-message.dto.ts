import { IsNotEmpty, IsString } from "class-validator";

export class SendMessageDto {
    @IsString()
    @IsNotEmpty()
    recipientId: string;

    @IsString()
    @IsNotEmpty()
    text: string;
}