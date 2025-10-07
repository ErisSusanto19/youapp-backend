import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";
import { User } from "src/users/schemas/user.schema";

@Schema({ timestamps: true })
export class Profile extends Document {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
    userId: User;

    @Prop({ required: true })
    displayName: string;
    
    @Prop({ default: null })
    avatarUrl: string;

    @Prop({ required: true })
    dateOfBirth: Date;

    @Prop({ required: true, enum: ['male', 'female', 'other'] })
    gender: string;

    @Prop()
    horoscope: string;

    @Prop()
    zodiac: string;

    @Prop([String])
    interests: string[];
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);