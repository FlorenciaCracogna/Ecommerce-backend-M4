import { Injectable } from '@nestjs/common';
import { CategoriesOrmRepository } from './categories.orm.repository';

@Injectable()
export class CategoriesRepository {
  constructor(
    private readonly categoriesOrmRepository: CategoriesOrmRepository,
  ) {}

  async getCategories() {
    return await this.categoriesOrmRepository.getCategories();
  }

  async addCategories(names: string[]) {
    return await this.categoriesOrmRepository.addCategories(names);
  }
}
