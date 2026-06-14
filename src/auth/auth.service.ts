import { Injectable, BadRequestException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import * as bcrypt from 'bcryptjs';
import { DataSource } from 'typeorm';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {

  constructor(
    private dataSource: DataSource,
  ) {}

  // ====================================
  // 🔥 REGISTER
  // ====================================

  async register(registerDto: RegisterDto) {

    const {
      nombre,
      email,
      password,
      telefono,
      direccion,
      rol,
    } = registerDto;

    const userExists = await this.dataSource.query(
      'SELECT * FROM users WHERE email = @0',
      [email]
    );

    if (userExists.length > 0) {
      throw new BadRequestException('El correo ya existe');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await this.dataSource.query(
      `INSERT INTO users (nombre, email, password, rol)
       OUTPUT INSERTED.id_usuario
       VALUES (@0, @1, @2, @3)`,
      [
        nombre,
        email,
        hashedPassword,
        (rol || 'HUESPED').toUpperCase(),
      ]
    );

    const userId = result[0].id_usuario;

    await this.dataSource.query(
      `INSERT INTO perfil (id_usuario, telefono, direccion)
       VALUES (@0, @1, @2)`,
      [
        userId,
        telefono || null,
        direccion || null,
      ]
    );

    return {
      message: 'Usuario registrado correctamente',
      user_id: userId,
    };
  }

  // ====================================
  // 🔥 LOGIN NORMAL
  // ====================================

  async login(loginDto: LoginDto) {

    const { email, password } = loginDto;

    const users = await this.dataSource.query(
      'SELECT * FROM users WHERE email = @0',
      [email]
    );

    if (users.length === 0) {
      throw new BadRequestException(
        'Usuario no encontrado'
      );
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      throw new BadRequestException(
        'Contraseña incorrecta'
      );
    }

    const token = jwt.sign(
      {
        id: user.id_usuario,
        rol: user.rol,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return {
      message: 'Login exitoso',

      access_token: token,

      user: {
        id: user.id_usuario,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      },
    };
  }

  // ====================================
  // 🔥 LOGIN GOOGLE
  // ====================================

  async googleLogin(body: any) {

    const {
      email,
      nombre,
      foto,
    } = body;

    /// 🔥 BUSCAR USUARIO
    let users = await this.dataSource.query(
      'SELECT * FROM users WHERE email = @0',
      [email]
    );

    let user;

    // ====================================
    // 🔥 SI NO EXISTE → CREAR
    // ====================================

    if (users.length === 0) {

      const result = await this.dataSource.query(
        `INSERT INTO users
        (nombre, email, password, rol, foto)
        OUTPUT INSERTED.*
        VALUES (@0, @1, @2, @3, @4)`,
        [
          nombre,
          email,
          '',
          'HUESPED',
          foto || '',
        ]
      );

      user = result[0];

      /// 🔥 CREAR PERFIL
      await this.dataSource.query(
        `INSERT INTO perfil
        (id_usuario)
        VALUES (@0)`,
        [user.id_usuario]
      );

    } else {

      user = users[0];
    }

    // ====================================
    // 🔥 JWT
    // ====================================

    const token = jwt.sign(
      {
        id: user.id_usuario,
        rol: user.rol,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return {

      message: 'Google login exitoso',

      access_token: token,

      user: {
        id: user.id_usuario,
        nombre: user.nombre,
        email: user.email,
        foto: user.foto,
        rol: user.rol,
      },
    };
  }
}