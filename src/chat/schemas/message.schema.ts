import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema, Types } from "mongoose";
import { Conversation } from "./conversation.schema";
import { User } from "src/users/schemas/user.schema";

@Schema({ timestamps: true })
export class Message extends Document {

    declare _id: Types.ObjectId;
    declare createdAt: Date;
    declare updatedAt: Date;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Conversation' })
    conversationId: Conversation;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
    senderId: User;

    @Prop({ required: true })
    text: string;
}

export const MessageSchema = SchemaFactory.createForClass(Message);