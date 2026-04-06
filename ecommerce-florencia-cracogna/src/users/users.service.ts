import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from 'src/dtos/CreateUserDto';
import { UpdateUserDto } from 'src/dtos/UpdateUserDto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  getUsers(validPage: number, validLimit: number) {
    return this.usersRepository.getUsers(validPage, validLimit);
  }

  getUserById(id: string) {
    return this.usersRepository.getUserById(id);
  }

  createUser(user: CreateUserDto) {
    return this.usersRepository.createUser(user);
  }

  updateUser(id: string, userData: UpdateUserDto) {
    return this.usersRepository.updateUser(id, userData);
  }

  deleteUser(id: string) {
    return this.usersRepository.deleteUser(id);
  }
}
