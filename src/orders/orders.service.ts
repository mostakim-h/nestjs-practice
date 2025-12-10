import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import {InjectModel} from "@nestjs/mongoose";
import {Orders} from "./orders.schema";
import {Model} from "mongoose";

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Orders.name) private orderModel: Model<Orders>) {
  }

  create(createOrderDto: CreateOrderDto) {
    return this.orderModel.create(createOrderDto);
  }

  findAll() {
    return this.orderModel.find().exec();
  }

  findOne(id: string) {
    return this.orderModel.findById(id).exec();
  }

  update(id: string, updateOrderDto: UpdateOrderDto) {
    return this.orderModel.findByIdAndUpdate(id, updateOrderDto);
  }

  remove(id: string) {
    return this.orderModel.findByIdAndDelete(id).exec();
  }
}
