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
  {
    id: '4',
    name: 'Monitor Samsung 24" Full HD',
    description: 'Monitor LED de 24 pulgadas con resolución Full HD',
    price: 220000,
    stock: 6,
    imgUrl: 'https://example.com/monitor-samsung.jpg',
  },
  {
    id: '5',
    name: 'Auriculares HyperX Cloud Stinger',
    description: 'Auriculares gamer con sonido envolvente y micrófono',
    price: 95000,
    stock: 12,
    imgUrl: 'https://example.com/hyperx.jpg',
  },
  {
    id: '6',
    name: 'Disco SSD Kingston 480GB',
    description: 'Unidad de estado sólido para mejorar rendimiento',
    price: 65000,
    stock: 15,
    imgUrl: 'https://example.com/ssd-kingston.jpg',
  },
  {
    id: '7',
    name: 'Memoria RAM Corsair 8GB DDR4',
    description: 'Módulo de memoria RAM de alta velocidad',
    price: 40000,
    stock: 20,
    imgUrl: 'https://example.com/ram-corsair.jpg',
  },
  {
    id: '8',
    name: 'Gabinete Gamer Sentey',
    description: 'Gabinete con panel lateral de vidrio templado',
    price: 80000,
    stock: 7,
    imgUrl: 'https://example.com/gabinete.jpg',
  },
  {
    id: '9',
    name: 'Fuente Corsair 650W',
    description: 'Fuente de alimentación certificada 80 Plus Bronze',
    price: 120000,
    stock: 9,
    imgUrl: 'https://example.com/fuente-corsair.jpg',
  },
  {
    id: '10',
    name: 'Placa de Video NVIDIA GTX 1660',
    description: 'GPU ideal para gaming en 1080p',
    price: 450000,
    stock: 4,
    imgUrl: 'https://example.com/gtx1660.jpg',
  },
  {
    id: '11',
    name: 'Webcam Logitech C920',
    description: 'Webcam Full HD ideal para streaming y videollamadas',
    price: 110000,
    stock: 11,
    imgUrl: 'https://example.com/webcam.jpg',
  },
  {
    id: '12',
    name: 'Router TP-Link AC1200',
    description: 'Router inalámbrico de doble banda',
    price: 70000,
    stock: 10,
    imgUrl: 'https://example.com/router.jpg',
  },
  {
    id: '13',
    name: 'Tablet Samsung Galaxy Tab A',
    description: 'Tablet de 10 pulgadas ideal para entretenimiento',
    price: 300000,
    stock: 5,
    imgUrl: 'https://example.com/tablet.jpg',
  },
  {
    id: '14',
    name: 'Smartphone Xiaomi Redmi Note 11',
    description: 'Celular con 6GB RAM y 128GB almacenamiento',
    price: 350000,
    stock: 13,
    imgUrl: 'https://example.com/xiaomi.jpg',
  },
  {
    id: '15',
    name: 'Impresora HP DeskJet 2775',
    description: 'Impresora multifunción inalámbrica',
    price: 90000,
    stock: 6,
    imgUrl: 'https://example.com/impresora.jpg',
  },
];

@Injectable()
export class ProductsRepository {
  async getProducts(): Promise<Product[]> {
    const allProducts = products;
    return allProducts;
  }
}
