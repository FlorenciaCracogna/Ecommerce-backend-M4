import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  getUsers(validPage: number, validLimit: number) {
    return this.usersRepository.getUsers(validPage, validLimit);
  }

  getUserById(id: string) {
    return this.usersRepository.getUserById(id);
  }

  createUser(user: Partial<User>) {
    return this.usersRepository.createUser(user);
  }

  updateUser(id: string, userData: Partial<User>) {
    return this.usersRepository.updateUser(id, userData);
  }

  deleteUser(id: string) {
    return this.usersRepository.deleteUser(id);
  }
}
