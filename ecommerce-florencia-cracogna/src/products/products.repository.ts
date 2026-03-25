import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsRepository {
  private products = [
    {
      id: 1,
      name: 'Notebook Lenovo IdeaPad 3',
      description: 'Notebook con procesador Ryzen 5, 8GB RAM y SSD 256GB',
      price: 850000,
      stock: true,
      imgUrl: 'https://example.com/notebook-lenovo.jpg',
    },
    {
      id: 2,
      name: 'Mouse Logitech G203',
      description: 'Mouse gamer con iluminación RGB y sensor de alta precisión',
      price: 25000,
      stock: true,
      imgUrl: 'https://example.com/mouse-logitech.jpg',
    },
    {
      id: 3,
      name: 'Teclado Mecánico Redragon Kumara',
      description: 'Teclado mecánico con switches blue y retroiluminación LED',
      price: 70000,
      stock: false,
      imgUrl: 'https://example.com/teclado-redragon.jpg',
    },
  ];

  getProducts() {
    return this.products;
  }
}
