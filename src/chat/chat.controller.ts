import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/send-message.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from 'src/users/schemas/user.schema';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api')
export class ChatController {
    constructor(private readonly chatService: ChatService) {}

    
    @Post('sendMessage')
    sendMessage(@GetUser() user: User, @Body() sendMessageDto: SendMessageDto) {    
        return this.chatService.sendMessage(user, sendMessageDto);
    }

    @Get('viewMessages/:conversationId')
    viewMessages(@GetUser() user: User, @Param('conversationId') conversationId: string) {
        return this.chatService.viewMessages(user, conversationId);
    }
}
