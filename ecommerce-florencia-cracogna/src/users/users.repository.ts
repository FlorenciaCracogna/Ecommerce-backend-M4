import { Injectable } from '@nestjs/common';

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  address: string;
  phone: string;
  country?: string | undefined;
  city?: string | undefined;
}

const users: User[] = [
  {
    id: '1',
    email: 'juan.perez@gmail.com',
    name: 'Juan Pérez',
    password: '123456',
    address: 'Av. Corrientes 1234',
    phone: '3624123456',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '2',
    email: 'maria.lopez@hotmail.com',
    name: 'María López',
    password: 'abcdef',
    address: 'Calle San Martín 456',
    phone: '3624567890',
    country: 'Argentina',
    city: 'Corrientes',
  },
  {
    id: '3',
    email: 'carlos.gomez@yahoo.com',
    name: 'Carlos Gómez',
    password: 'qwerty',
    address: 'Av. Sarmiento 789',
    phone: '3624987654',
    country: 'Argentina',
    city: 'Resistencia',
  },
];

@Injectable()
export class UsersRepository {
  async getUsers(): Promise<User[]> {
    const allUsers = users;
    return allUsers;
  }
}
