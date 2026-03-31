import { Injectable } from '@nestjs/common';
import { UsersRepository } from 'src/users/users.repository';

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}
  getAuths() {
    return 'Acá podes ver todas las autenticaciones';
  }

  async signIn(email: string, password: string) {
    if (!email || !password) return 'Email o password incorrectos';

    const foundUser = await this.usersRepository.getUserByEmail(email);

    if (!foundUser) return 'Email o password incorrectos';

    if (foundUser.password !== password) return 'Email o password incorrectos';

    return 'Usuario logueado (TOKEN)';
  }
}
