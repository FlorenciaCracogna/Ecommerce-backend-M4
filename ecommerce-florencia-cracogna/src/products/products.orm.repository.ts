import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Product } from './products.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProductsOrmRepository {
  constructor(
    @InjectRepository(Product)
    private readonly productsOrmRepository: Repository<Product>,
  ) {}

  async getAllProducts(validPage: number, validLimit: number) {
    const skip = (validPage - 1) * validLimit;
    const products = await this.productsOrmRepository.find({
      skip,
      take: validLimit,
    });

    return products;
  }

  async getProductById(id: string) {
    const product = await this.productsOrmRepository.findOne({
      where: { id },
    });
    if (!product) return `Producto con id: ${id} no encontrado`;
    return product;
  }

  async createProduct(product: Partial<Product>) {
    const newProduct = this.productsOrmRepository.create(product);
    return await this.productsOrmRepository.save(newProduct);
  }

  async updateProduct(id: string, productData: Partial<Product>) {
    const product = await this.productsOrmRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new Error(`Producto con id: ${id} no encontrado`);
    }

    Object.assign(product, productData);
    await this.productsOrmRepository.save(product);
    return id;
  }

  async deleteProduct(id: string) {
    const product = await this.productsOrmRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new Error(`Producto con id: ${id} no encontrado`);
    }
    await this.productsOrmRepository.remove(product);
    return id;
  }
}
