import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { Product } from './products.entity';
import productsData from '../utils/products.json';
import { SeedProduct } from './products-seeder.interface';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  getAllProducts(validPage: number, validLimit: number) {
    return this.productsRepository.getAllProducts(validPage, validLimit);
  }

  getProductsById(id: string) {
    return this.productsRepository.getProductById(id);
  }

  createProduct(product: Partial<Product>) {
    return this.productsRepository.createProduct(product);
  }

  updateProduct(id: string, productData: Partial<Product>) {
    return this.productsRepository.updateProduct(id, productData);
  }

  deleteProduct(id: string) {
    return this.productsRepository.deleteProduct(id);
  }

  async addProducts() {
    return await this.productsRepository.addProducts(
      productsData as SeedProduct[],
    );
  }
}
