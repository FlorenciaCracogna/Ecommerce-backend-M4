import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Role } from '../enums/roles.enum';
import { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user?: {
    roles: Role[];
    isAdmin?: boolean;
  };
} // me hizo agregar prettier por errores de tipado

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const routeRoles = this.reflector.getAllAndOverride<Role[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]); //aceso a la MetaData
    if (!routeRoles) return true;

    const request: AuthenticatedRequest = context.switchToHttp().getRequest(); //acceso al contexto
    if (!request.user) {
      throw new ForbiddenException('Usuario no autenticado');
    }
    const userRoles: Role[] = request.user.roles;

    const isAllowed = routeRoles.some((role) => userRoles.includes(role));

    if (!isAllowed) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    return true;
  }
}
