import mongoose from "mongoose";

export class CreateOrderDto {
  orderNumber: string;
  clientId: mongoose.Types.ObjectId;
  clientName: string;
  clientPhoneNumber: string;
  status: string;
  items: {
    productId: mongoose.Types.ObjectId;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  shippingAddress: {
    district: string;
    fullAddress: string;
  }
}
