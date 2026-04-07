import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersRepository } from '../users/users.repository';

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}
  getAuths() {
    return 'Acá podes ver todas las autenticaciones';
  }

  async signIn(email: string, password: string) {
    const foundUser = await this.usersRepository.getUserByEmail(email);

    if (!foundUser || foundUser.password !== password) {
      throw new UnauthorizedException('Email o password incorrectos');
    }

    return 'Usuario logueado (TOKEN)';
  }
}
