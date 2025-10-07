import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/send-message.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from 'src/users/schemas/user.schema';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { MessageEntity } from './entities/message.entity';

@ApiTags('Chat')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api')
export class ChatController {
    constructor(private readonly chatService: ChatService) {}

    @Post('sendMessage')
    @ApiOperation({ summary: 'Send a new message to another user' })
    @ApiResponse({ status: 201, description: 'Message sent successfully.', type: MessageEntity })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    @ApiResponse({ status: 400, description: 'Bad Request (e.g., invalid recipient ID).' })
    sendMessage(@GetUser() user: User, @Body() sendMessageDto: SendMessageDto) {    
        return this.chatService.sendMessage(user, sendMessageDto);
    }

    @ApiOperation({ summary: 'View all messages in a conversation' })
    @ApiParam({ 
        name: 'conversationId', 
        required: true, 
        description: 'The MongoDB ObjectId of the conversation.',
        example: '635f7b2b1d3e8a4a2d8bdef'
    })
    @ApiResponse({ status: 200, description: 'A list of messages.', type: [MessageEntity] })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    @ApiResponse({ status: 404, description: 'Conversation not found or user is not a participant.' })
    @Get('viewMessages/:conversationId')
    viewMessages(@GetUser() user: User, @Param('conversationId') conversationId: string) {
        return this.chatService.viewMessages(user, conversationId);
    }
}
