import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthGuard implements CanActivate {

  canActivate(context: ExecutionContext): boolean {

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new ForbiddenException('Token no enviado');
    }

    try {
      const token = authHeader.replace('Bearer ', '');

      const decoded: any = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      request.user = decoded;

      return true;

    } catch {
      throw new ForbiddenException('Token inválido o expirado');
    }
  }
}