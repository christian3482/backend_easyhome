import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {

    const requiredRoles = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );

    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();

    const user = request.user;

    if (!user) {
      throw new ForbiddenException(
        'Usuario no autenticado',
      );
    }

    /// 🔥 NORMALIZAR ROL DEL JWT
    const userRole = user.rol
      ?.trim()
      .toUpperCase();

    /// 🔥 NORMALIZAR ROLES DEL DECORADOR
    const roles = requiredRoles.map(
      role => role.trim().toUpperCase(),
    );

    console.log("ROL USER:");
    console.log(userRole);

    console.log("ROLES REQUERIDOS:");
    console.log(roles);

    const hasPermission =
      roles.includes(userRole);

    if (!hasPermission) {
      throw new ForbiddenException(
        'No tienes permiso',
      );
    }

    return true;
  }
}