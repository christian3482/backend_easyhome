import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

import { supabase } from '../supabase/supabase.client';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new ForbiddenException('Token no enviado');
    }

    const token = authHeader.replace('Bearer ', '');

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    const userId = data.user.id;

    // 🔥 TRAER ROL
    const { data: perfil, error: perfilError } = await supabase
      .from('perfiles')
      .select('id, rol')
      .eq('id', userId)
      .single();

    if (perfilError || !perfil) {
      throw new ForbiddenException('Perfil no encontrado');
    }

    request.user = {
      id: perfil.id,
      rol: perfil.rol,
    };

    return true;
  }
}