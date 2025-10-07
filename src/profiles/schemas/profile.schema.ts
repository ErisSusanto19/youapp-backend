import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";
import { User } from "src/users/schemas/user.schema";

@Schema({ timestamps: true })
export class Profile extends Document {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User' })
    userId: User;

    @Prop({ required: true })
    displayName: string;
    
    @Prop()
    avatarUrl: string;

    @Prop({ required: true })
    dateOfBirth: Date;

    @Prop({ required: true })
    gender: string; // "male", "female", "other"

    @Prop()
    horoscope: string;

    @Prop([String])
    interests: string[];
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);