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
  {
    id: '4',
    email: 'laura.martinez@gmail.com',
    name: 'Laura Martínez',
    password: 'pass123',
    address: 'Calle Belgrano 123',
    phone: '3624001111',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '5',
    email: 'diego.fernandez@hotmail.com',
    name: 'Diego Fernández',
    password: 'abc123',
    address: 'Av. Alberdi 456',
    phone: '3624002222',
    country: 'Argentina',
    city: 'Corrientes',
  },
  {
    id: '6',
    email: 'sofia.garcia@yahoo.com',
    name: 'Sofía García',
    password: 'sofia123',
    address: 'Calle Mitre 789',
    phone: '3624003333',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '7',
    email: 'lucas.rodriguez@gmail.com',
    name: 'Lucas Rodríguez',
    password: 'lucas123',
    address: 'Av. Paraguay 101',
    phone: '3624004444',
    country: 'Argentina',
    city: 'Corrientes',
  },
  {
    id: '8',
    email: 'valentina.lopez@hotmail.com',
    name: 'Valentina López',
    password: 'vale123',
    address: 'Calle Santa Fe 202',
    phone: '3624005555',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '9',
    email: 'martin.gomez@gmail.com',
    name: 'Martín Gómez',
    password: 'martin123',
    address: 'Av. Italia 303',
    phone: '3624006666',
    country: 'Argentina',
    city: 'Corrientes',
  },
  {
    id: '10',
    email: 'camila.sanchez@yahoo.com',
    name: 'Camila Sánchez',
    password: 'cami123',
    address: 'Calle Rivadavia 404',
    phone: '3624007777',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '11',
    email: 'nico.perez@gmail.com',
    name: 'Nicolás Pérez',
    password: 'nico123',
    address: 'Av. Lavalle 505',
    phone: '3624008888',
    country: 'Argentina',
    city: 'Corrientes',
  },
  {
    id: '12',
    email: 'flor.torres@hotmail.com',
    name: 'Flor Torres',
    password: 'flor123',
    address: 'Calle Moreno 606',
    phone: '3624009999',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '13',
    email: 'gonzalo.ruiz@gmail.com',
    name: 'Gonzalo Ruiz',
    password: 'gonza123',
    address: 'Av. Vélez Sarsfield 707',
    phone: '3624011111',
    country: 'Argentina',
    city: 'Corrientes',
  },
  {
    id: '14',
    email: 'paula.acosta@yahoo.com',
    name: 'Paula Acosta',
    password: 'paula123',
    address: 'Calle Brown 808',
    phone: '3624012222',
    country: 'Argentina',
    city: 'Resistencia',
  },
  {
    id: '15',
    email: 'federico.diaz@gmail.com',
    name: 'Federico Díaz',
    password: 'fede123',
    address: 'Av. San Martín 909',
    phone: '3624013333',
    country: 'Argentina',
    city: 'Corrientes',
  },
];

@Injectable()
export class UsersRepository {
  async getUsers(validPage: number, validLimit: number) {
    const start = (validPage - 1) * validLimit;
    const end = start + validLimit;
    const userList = users.slice(start, end);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return userList.map(({ password, ...userNoPassword }) => userNoPassword);
  }

  async getUserById(id: string) {
    const foundUser = users.find((user) => user.id === id);
    if (!foundUser) return `Usuario con id: ${id} no encontrado`;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userNoPassword } = foundUser;
    return userNoPassword;
  }

  getUserByEmail(email: string) {
    const foundUser = users.find((user) => user.email === email);
    return foundUser;
  }

  async createUser(user: any) {
    const id = String(users.length + 1);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const newUser = { id, ...user };
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    users.push(newUser);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
    return newUser.id;
  }

  async updateUser(id: string, userData: any) {
    const foundUser = users.find((user) => user.id === id);
    if (!foundUser) return `Usuario con id: ${id} no encontrado`;

    Object.assign(foundUser, userData);
    return id;
  }

  async deleteUser(id: string) {
    const userIndex = users.findIndex((user) => user.id === id);
    if (userIndex === -1) return `Usuario con id: ${id} no encontrado`;
    users.splice(userIndex, 1);
    return id;
  }
}
