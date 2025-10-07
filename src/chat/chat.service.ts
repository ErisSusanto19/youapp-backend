import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Message } from './schemas/message.schema';
import { Conversation } from './schemas/conversation.schema';
import { User } from 'src/users/schemas/user.schema';
import { SendMessageDto } from './dto/send-message.dto';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';

@Injectable()
export class ChatService {
    constructor(
        @InjectModel(Conversation.name) private conversationModel: Model<Conversation>,
        @InjectModel(Message.name) private messageModel: Model<Message>,
        private readonly amqpConnection: AmqpConnection,
    ) {}

    async sendMessage(sender: User, sendMessageDto: SendMessageDto): Promise<Message> {
        const { recipientId, text } = sendMessageDto;

        let conversation = await this.conversationModel.findOne({
            participants: { $all: [sender._id, new Types.ObjectId(recipientId)] },
        });

        if (!conversation) {
        conversation = await this.conversationModel.create({
            participants: [sender._id, new Types.ObjectId(recipientId)],
        });
        }

        const newMessage = await this.messageModel.create({
            conversationId: conversation._id,
            senderId: sender._id,
            text,
        });

        conversation.lastMessage = {
            senderId: sender,
            text: text,
            createdAt: newMessage.createdAt,
        };
        await conversation.save();
        
        this.amqpConnection.publish(
            'chat_exchange',
            'message.sent',
            {
                message: newMessage,
                recipientId: recipientId,
            },
        );

        return newMessage;
    }
    
    async viewMessages(user: User, conversationId: string): Promise<Message[]> {
        const conversation = await this.conversationModel.findById(conversationId);
        if (!conversation || !conversation.participants.some(p => p.equals(user._id))) {
            throw new NotFoundException('Conversation not found or you are not a participant');
        }
        
        return this.messageModel
            .find({ conversationId: new Types.ObjectId(conversationId) })
            .sort({ createdAt: -1 })
            .limit(50)
            .populate('senderId', 'username')
            .exec();
    }
}
