export class CreateProductDto {
  title: string;
  description: string;
  quantity: number;
  regularPrice: number;
  discount?: number;
  currentPrice: number;
  category: string;
  imageUrl: string[];
}
