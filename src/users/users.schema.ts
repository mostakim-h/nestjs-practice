import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document} from "mongoose";

@Schema()
export class User extends Document {
  @Prop({required: true, trim: true})
  fullName: string;

  @Prop({required: true, unique: true})
  email: string;

  @Prop({required: true})
  password: string;

  @Prop({required: true, enum: ['user', 'admin'], default: 'user'})
  role: string;

  @Prop({required: true, enum: ['free', 'premium', 'enterprise'], default: 'free'})
  plan: string;
}

export const UserSchema = SchemaFactory.createForClass(User);