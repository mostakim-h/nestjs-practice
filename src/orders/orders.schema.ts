import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import mongoose, {Document, Model} from "mongoose";
import {Product} from "../products/products.schema";
import {Clients} from "../clients/clients.schema";

@Schema({timestamps: true})
export class Orders extends Document {
  @Prop({required: true})
  orderNumber: string;

  @Prop({
    required: true, ref(ref: string | boolean | Model<Clients>): any {
      return 'Clients';
    }
  })
  clientId: mongoose.Types.ObjectId;

  @Prop({required: true})
  clientName: string;

  @Prop({required: true})
  clientPhoneNumber: string;

  @Prop({required: true, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled']})
  status: string;

  @Prop({required: true})
  totalAmount: number;

  @Prop({
    required: true, type: Array, ref(ref: string | boolean | Model<Product>): any {
      return 'Products';
    }
  })
  items: Array<{
    productId: mongoose.Types.ObjectId;
    quantity: number;
    price: number;
  }>;

  @Prop({required: true, type: Object})
  shippingAddress: {
    district: string;
    fullAddress: string;
  }
}

export const OrdersSchema = SchemaFactory.createForClass(Orders);