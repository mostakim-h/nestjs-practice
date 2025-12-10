import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document} from "mongoose";

@Schema()
export class Product extends Document {
  @Prop({required: true, unique: true, trim: true})
  sku: string;

  @Prop({required: true, trim: true})
  title: string;

  @Prop({required: true})
  description: string;

  @Prop({required: true})
  quantity: number;

  @Prop({required: true})
  regularPrice: number;

  @Prop({required: false, default: 0})
  discount: number;

  @Prop({required: true})
  currentPrice: number;

  @Prop({required: true, trim: true})
  category: string;

  @Prop({required: true})
  brand: string;

  @Prop({required: false})
  imageUrl: string[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);