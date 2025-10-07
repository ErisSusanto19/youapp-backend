import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { OnGatewayConnection, OnGatewayDisconnect, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Message } from './schemas/message.schema';

@WebSocketGateway({
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private onlineUsers = new Map<string, string>();

  handleConnection(client: Socket, ...args: any[]) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.onlineUsers.set(userId, client.id);
      console.log(`User connected: ${userId} with socket ID: ${client.id}`);
      console.log('Online users:', this.onlineUsers);
    }
  }

  handleDisconnect(client: Socket) {
    const userId = [...this.onlineUsers.entries()]
        .find(([key, value]) => value === client.id)?.[0];
    if (userId) {
        this.onlineUsers.delete(userId);
        console.log(`User disconnected: ${userId}`);
        console.log('Online users:', this.onlineUsers);
    }
  }

  @RabbitSubscribe({
    exchange: 'chat_exchange',
    routingKey: 'message.sent',
    queue: 'chat_notifications_queue',
  })
  public async handleNewMessage(payload: { message: Message; recipientId: string }) {
    console.log(`Received new message for recipient: ${payload.recipientId}`);
    
    const recipientSocketId = this.onlineUsers.get(payload.recipientId);

    if (recipientSocketId) {
      console.log(`Recipient is online. Emitting 'newMessage' to socket ${recipientSocketId}`);
      this.server.to(recipientSocketId).emit('newMessage', payload.message);

    } else {
      console.log(`Recipient ${payload.recipientId} is offline.`);
    }
  }
}
