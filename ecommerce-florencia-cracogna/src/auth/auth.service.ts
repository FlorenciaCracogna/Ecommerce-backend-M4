import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  getAuths() {
    return 'Acá podes ver todas las autenticaciones';
  }
}
