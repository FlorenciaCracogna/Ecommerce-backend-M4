import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersRepository } from '../users/users.repository';
import * as bcrypt from 'bcrypt';
import { SignUpUserDto } from './dto/SignUpUser.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}
  getAuths() {
    return 'Acá podes ver todas las autenticaciones';
  }

  async signUp(userData: SignUpUserDto) {
    const { email, password, confirmPassword, ...restUserData } = userData;
    const foundUser = await this.usersRepository.getUserByEmail(email);
    if (foundUser)
      throw new BadRequestException(
        'Ya existe un usuario creado con el mail ingresado',
      );

    if (password !== confirmPassword)
      throw new BadRequestException(
        'Los campos de contraseña y confirmar contraseña no coinciden',
      );

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const hashedPassword: string = await bcrypt.hash(password, 10);

    return await this.usersRepository.createUser({
      ...restUserData,
      email,
      password: hashedPassword,
    });
  }

  async signIn(email: string, password: string) {
    const foundUser = await this.usersRepository.getUserByEmail(email);

    if (!foundUser) {
      throw new UnauthorizedException('Correo o contraseña son incorrectos');
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const validPassword = await bcrypt.compare(password, foundUser.password);
    if (!validPassword)
      throw new UnauthorizedException('Correo o contraseña son incorrectos');

    const payload = {
      id: foundUser.id,
    };
    const token = this.jwtService.sign(payload);

    return { message: 'Usuario logueado', token: token };
  }
}
