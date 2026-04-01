import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';
import productsData from '../utils/products.json';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}

  getCategories() {
    return this.categoriesRepository.getCategories();
  }

  async addCategories() {
    const categoryNames = [
      ...new Set(productsData.map((product) => product.category)),
    ];
    return await this.categoriesRepository.addCategories(categoryNames);
  }
}
