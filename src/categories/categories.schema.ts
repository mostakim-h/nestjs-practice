import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Document} from "mongoose";

@Schema()
export class Categories extends Document{
  @Prop({required: true, unique: true, trim: true})
  name: string;

  @Prop({required: false})
  description: string;

  @Prop({required: true, default: true})
  isActive: boolean;

  @Prop({required: true})
  color: string;

  @Prop({required: true})
  icon: string;
}

export const CategoriesSchema = SchemaFactory.createForClass(Categories);