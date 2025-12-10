import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import mongoose, {Document, Model} from "mongoose";

@Schema()
export class Clients extends Document {
  @Prop({required: true, trim: true})
  fullName: string;

  @Prop({required: false, unique: true, trim: true})
  email: string;

  @Prop({required: false, trim: true})
  phoneNumber: number;

  @Prop({
    required: false,
    trim: true,
    ref(ref: string | boolean | Model<any>): any {
      return 'Addresses';
    },
    default: null
  })
  defaultAddressId: mongoose.Types.ObjectId;
}

export const ClientSchema = SchemaFactory.createForClass(Clients);