import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema, Types } from "mongoose";
import { User } from "src/users/schemas/user.schema";

@Schema({ _id: false })
class LastMessage {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
    senderId: User;

    @Prop()
    text: string;

    @Prop()
    createdAt: Date;
}

@Schema({ timestamps: true })
export class Conversation extends Document {
  @Prop([{ type: MongooseSchema.Types.ObjectId, ref: 'User' }])
  participants: Types.ObjectId[];

  @Prop({ type: LastMessage })
  lastMessage: LastMessage;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);