import { ApiProperty } from '@nestjs/swagger';

class SenderEntity {
    @ApiProperty({ example: '635f7b2b1d3e8a4a2d8b4567' })
    _id: string;

    @ApiProperty({ example: 'johndoe' })
    username: string;
}

export class MessageEntity {
    @ApiProperty({ example: '635f7b2b1d3e8a4a2d8b4abc' })
    _id: string;

    @ApiProperty({ example: '635f7b2b1d3e8a4a2d8bdef' })
    conversationId: string;

    @ApiProperty({ type: SenderEntity })
    senderId: SenderEntity;

    @ApiProperty({ example: 'Hello, how are you?' })
    text: string;

    @ApiProperty({ example: '2025-10-07T10:00:00.000Z' })
    createdAt: Date;

    @ApiProperty({ example: '2025-10-07T10:00:00.000Z' })
    updatedAt: Date;
}