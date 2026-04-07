import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/CreateUser.dto';
import { UpdateUserDto } from './dto/UpdateUser.dto';

@Injectable()
export class UsersOrmRepository {
  constructor(
    @InjectRepository(User)
    private readonly ormUsersRepository: Repository<User>,
  ) {}

  async getAllUsers(validPage: number, validLimit: number) {
    const skip = (validPage - 1) * validLimit;
    const users = await this.ormUsersRepository.find({
      skip,
      take: validLimit,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return users.map(({ password, ...usersNoPassword }) => usersNoPassword);
  }

  async getUserById(id: string) {
    const user = await this.ormUsersRepository.findOne({
      where: { id },
      relations: {
        orders: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id: ${id} no encontrado`);
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      phone: user.phone,
      country: user.country,
      city: user.city,
      orders: user.orders.map((order) => ({
        id: order.id,
        date: order.date,
      })),
    };
  }

  async getUserByEmail(email: string) {
    const user = await this.ormUsersRepository.findOne({
      where: { email },
    });
    return user;
  }

  async createUser(userData: CreateUserDto) {
    const newUser = this.ormUsersRepository.create(userData);
    return await this.ormUsersRepository.save(newUser);
  }

  async updateUser(id: string, userData: UpdateUserDto) {
    const user = await this.ormUsersRepository.findOne({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException(`Usuario con id: ${id} no encontrado`);
    }
    Object.assign(user, userData);
    await this.ormUsersRepository.save(user);
    return id;
  }

  async deleteUser(id: string) {
    const user = await this.ormUsersRepository.findOne({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException(`Usuario con id: ${id} no encontrado`);
    }
    await this.ormUsersRepository.remove(user);
    return id;
  }
}
