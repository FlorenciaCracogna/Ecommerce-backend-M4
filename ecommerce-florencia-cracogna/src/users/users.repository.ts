import { Injectable } from '@nestjs/common';
import { UsersOrmRepository } from './users.orm.repository';
import { CreateUserDto } from 'src/dtos/CreateUserDto';
import { UpdateUserDto } from 'src/dtos/UpdateUserDto';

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

  async createUser(userData: CreateUserDto) {
    const user = await this.usersOrmRepository.createUser(userData);
    return user.id;
  }

  async updateUser(id: string, userData: UpdateUserDto) {
    return await this.usersOrmRepository.updateUser(id, userData);
  }

  async deleteUser(id: string) {
    return await this.usersOrmRepository.deleteUser(id);
  }
}
