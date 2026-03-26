import { Injectable } from '@nestjs/common';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imgUrl: string;
}
const products: Product[] = [
  {
    id: '1',
    name: 'Notebook Lenovo IdeaPad 3',
    description: 'Notebook con procesador Ryzen 5, 8GB RAM y SSD 256GB',
    price: 850000,
    stock: 10,
    imgUrl: 'https://example.com/notebook-lenovo.jpg',
  },
  {
    id: '2',
    name: 'Mouse Logitech G203',
    description: 'Mouse gamer con iluminación RGB y sensor de alta precisión',
    price: 25000,
    stock: 5,
    imgUrl: 'https://example.com/mouse-logitech.jpg',
  },
  {
    id: '3',
    name: 'Teclado Mecánico Redragon Kumara',
    description: 'Teclado mecánico con switches blue y retroiluminación LED',
    price: 70000,
    stock: 8,
    imgUrl: 'https://example.com/teclado-redragon.jpg',
  },
];

@Injectable()
export class ProductsRepository {
  async getProducts(): Promise<Product[]> {
    const allProducts = products;
    return allProducts;
  }
}
