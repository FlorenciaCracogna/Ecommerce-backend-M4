import { Injectable } from '@nestjs/common';
import { UsersOrmRepository } from './users.orm.repository';
import { User } from './user.entity';

@Injectable()
export class UsersRepository {
  constructor(private readonly usersOrmRepository: UsersOrmRepository) {}

  async getUsers(validPage: number, validLimit: number) {
    return await this.usersOrmRepository.getAllUsers(validPage, validLimit);
  }

  async getUserById(id: string) {
    return await this.usersOrmRepository.getUserById(id);
  }

  async getUserByEmail(email: string) {
    return await this.usersOrmRepository.getUserByEmail(email);
  }

  async createUser(userData: Partial<User>) {
    const user = await this.usersOrmRepository.createUser(userData);
    return user.id;
  }

  async updateUser(id: string, userData: Partial<User>) {
    return await this.usersOrmRepository.updateUser(id, userData);
  }

  async deleteUser(id: string) {
    return await this.usersOrmRepository.deleteUser(id);
  }
}
