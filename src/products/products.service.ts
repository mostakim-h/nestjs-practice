import {Injectable} from '@nestjs/common';
import {CreateProductDto} from './dto/create-product.dto';
import {UpdateProductDto} from './dto/update-product.dto';
import {InjectModel} from "@nestjs/mongoose";
import {Model} from "mongoose";
import {Product} from "./products.schema";

@Injectable()
export class ProductsService {

  constructor(@InjectModel("Product") private readonly productModel: Model<Product>) {
  }

  create(createProductDto: CreateProductDto) {
    const currentPrice = createProductDto.regularPrice - (createProductDto.discount || 0);
    return this.productModel.create({...createProductDto, currentPrice});
  }

  findAll() {
    return this.productModel.find().exec();
  }

  findOne(id: string) {
    return this.productModel.findById(id).exec();
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    return this.productModel.findByIdAndUpdate(id, updateProductDto);
  }

  remove(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }
}
