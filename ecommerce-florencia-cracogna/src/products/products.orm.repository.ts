import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Product } from './products.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from 'src/categories/categories.entity';
import { SeedProduct } from './products-seeder.interface';

@Injectable()
export class ProductsOrmRepository {
  constructor(
    @InjectRepository(Product)
    private readonly productsOrmRepository: Repository<Product>,

    @InjectRepository(Category)
    private readonly categoriesOrmRepository: Repository<Category>,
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

  async addProducts(productsData: SeedProduct[]) {
    const names = productsData.map((product) => product.name);

    const existingProducts = await this.productsOrmRepository.find({
      where: {
        name: In(names),
      },
    });

    const existingNames = existingProducts.map((product) => product.name);

    const productsToSave: Product[] = [];

    for (const productData of productsData) {
      if (existingNames.includes(productData.name)) continue;

      const category = await this.categoriesOrmRepository.findOne({
        where: { name: productData.category },
      });

      if (!category) continue;

      const newProduct = this.productsOrmRepository.create({
        name: productData.name,
        description: productData.description,
        price: productData.price,
        stock: productData.stock,
        category,
      });

      productsToSave.push(newProduct);
    }
    if (!productsToSave.length) {
      return {
        message:
          'No se agregaron productos porque ya estaban creados o no tenían categpría válida',
      };
    }
    return await this.productsOrmRepository.save(productsToSave);
  }
}
