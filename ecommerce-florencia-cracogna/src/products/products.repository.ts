import { Injectable } from '@nestjs/common';
import { ProductsOrmRepository } from './products.orm.repository';
import { SeedProduct } from './dto/ProductSeeder.dto';
import { CreateProductDto } from './dto/CreateProduct.dto';
import { UpdateProductDto } from './dto/UpdateProduct.dto';

@Injectable()
export class ProductsRepository {
  constructor(private readonly productsOrmRepository: ProductsOrmRepository) {}

  getAllProducts(validPage: number, validLimit: number) {
    return this.productsOrmRepository.getAllProducts(validPage, validLimit);
  }

  getProductById(id: string) {
    return this.productsOrmRepository.getProductById(id);
  }

  async createProduct(product: CreateProductDto) {
    const newProduct = await this.productsOrmRepository.createProduct(product);
    return newProduct.id;
  }

  updateProduct(id: string, productData: UpdateProductDto) {
    return this.productsOrmRepository.updateProduct(id, productData);
  }

  deleteProduct(id: string) {
    return this.productsOrmRepository.deleteProduct(id);
  }

  async addProducts(productsData: SeedProduct[]) {
    return await this.productsOrmRepository.addProducts(productsData);
  }
}
