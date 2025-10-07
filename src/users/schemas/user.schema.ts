import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Transform } from 'class-transformer';

@Schema({ 
    timestamps: true,
    toJSON: {
        transform: (doc: Document, ret: Record<string, any>) => {
            delete ret.password;
            delete ret.__v;
            return ret;
        },
    },
})
export class User extends Document {
    declare _id: Types.ObjectId;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, unique: true })
    username: string;

    @Prop({ required: true })
    password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);