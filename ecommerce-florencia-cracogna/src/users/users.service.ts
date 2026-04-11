import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
// import { CreateUserDto } from './dto/CreateUser.dto';
import { UpdateUserDto } from './dto/UpdateUser.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  getUsers(validPage: number, validLimit: number) {
    return this.usersRepository.getAllUsers(validPage, validLimit);
  }

  getUserById(id: string) {
    return this.usersRepository.getUserById(id);
  }

  // async createUser(user: CreateUserDto) {
  //   const existingUser = await this.usersRepository.getUserByEmail(user.email);

  //   if (existingUser) {
  //     throw new BadRequestException('Ya existe un usuario con ese email');
  //   }

  //   return this.usersRepository.createUser(user);
  // }

  updateUser(id: string, userData: UpdateUserDto) {
    return this.usersRepository.updateUser(id, userData);
  }

  deleteUser(id: string) {
    return this.usersRepository.deleteUser(id);
  }
}
