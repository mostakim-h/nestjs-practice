import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document} from "mongoose";

@Schema()
export class Brands extends Document {
  @Prop({required: true, unique: true, trim: true})
  name: string;

  @Prop({required: false})
  description: string;

  @Prop({required: true, default: true})
  isActive: boolean;

  @Prop({required: false})
  logoUrl: string;
}

export const BrandsSchema = SchemaFactory.createForClass(Brands);