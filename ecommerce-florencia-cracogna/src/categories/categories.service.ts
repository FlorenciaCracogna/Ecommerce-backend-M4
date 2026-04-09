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
    const categoryNames = productsData.map((product) => product.category);
    const uniqueCategories = [...new Set(categoryNames)];
    return await this.categoriesRepository.addCategories(uniqueCategories);
  }
}
