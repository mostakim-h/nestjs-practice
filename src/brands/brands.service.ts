import { Injectable } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import {InjectModel} from "@nestjs/mongoose";
import {Brands} from "./brands.schema";
import {Model} from "mongoose";

@Injectable()
export class BrandsService {
  constructor(@InjectModel(Brands.name) private brandModal: Model<Brands>) {
  }
  
  create(createBrandDto: CreateBrandDto) {
    return this.brandModal.create(createBrandDto);
  }

  findAll() {
    return this.brandModal.find().exec();
  }

  findOne(id: string) {
    return this.brandModal.findById(id).exec();
  }

  update(id: string, updateBrandDto: UpdateBrandDto) {
    return this.brandModal.findByIdAndUpdate(id, updateBrandDto);
  }

  remove(id: string) {
    return this.brandModal.findByIdAndDelete(id).exec();
  }
}
