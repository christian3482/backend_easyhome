import { Injectable, BadRequestException } from '@nestjs/common';
import { supabase } from '../supabase/supabase.client';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

  async register(registerDto: RegisterDto) {

    const { email, password, nombre, telefono, direccion } = registerDto;

    // 1️⃣ Crear usuario en Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      throw new BadRequestException(authError.message);
    }

    const userId = authData.user?.id;

    if (!userId) {
      throw new BadRequestException('No se pudo crear el usuario');
    }

    // 2️⃣ Crear perfil en tu tabla perfiles
    const { error: perfilError } = await supabase
      .from('perfiles')
      .insert({
        id: userId,
        nombre: nombre,
        email: email,
        telefono: telefono,
        direccion: direccion,
        rol: 'huesped'
      });

    if (perfilError) {
      throw new BadRequestException(perfilError.message);
    }

    /// 2️⃣ CREAR PERFIL DETALLE
    const { error: detalleError } = await supabase
      .from('perfil_detalle')
      .insert({
        usuario_id: userId
      });

    if (detalleError) {
      throw new BadRequestException(detalleError.message);
    }

    return {
      message: 'Usuario registrado correctamente',
      user_id: userId
    };
  }

  async login(loginDto: LoginDto) {

    const { email, password } = loginDto;

    // 1️⃣ Login en Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new BadRequestException(error.message);
    }

    const userId = data.user?.id;

    if (!userId) {
      throw new BadRequestException('Usuario no encontrado');
    }

    // 2️⃣ Buscar perfil en tu tabla perfiles
    const { data: perfil, error: perfilError } = await supabase
      .from('perfiles')
      .select('id, nombre, email, rol')
      .eq('id', userId)
      .single();

    if (perfilError) {
      throw new BadRequestException('Perfil no encontrado');
    }

    return {
      message: 'Login exitoso',
      access_token: data.session?.access_token,
      user: {
        id: perfil.id,
        nombre: perfil.nombre,
        email: perfil.email,
        rol: perfil.rol
      }
    };
  }

}