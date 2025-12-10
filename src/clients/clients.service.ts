import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import {InjectModel} from "@nestjs/mongoose";
import {Clients} from "./clients.schema";
import {Model} from "mongoose";

@Injectable()
export class ClientsService {
  constructor(@InjectModel(Clients.name) private readonly clientModel: Model<Clients>) {
  }

  create(createClientDto: CreateClientDto) {
    return this.clientModel.create(createClientDto);
  }

  findAll() {
    return this.clientModel.find().exec();
  }

  findOne(id: string) {
    return this.clientModel.findById(id).exec();
  }

  update(id: string, updateClientDto: UpdateClientDto) {
    return this.clientModel.findByIdAndUpdate(id, updateClientDto);
  }

  remove(id: string) {
    return this.clientModel.findByIdAndDelete(id).exec();
  }
}
