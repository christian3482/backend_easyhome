import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';
import { Perfil } from '../perfil/perfil.entity';
import { PerfilDetalle } from '../perfil_detalle/perfil_detalle.entity';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Perfil)
    private perfilRepo: Repository<Perfil>,

    @InjectRepository(PerfilDetalle)
    private detalleRepo: Repository<PerfilDetalle>,
  ) { }

  async findOne(id: string, token: string) {

    const user = await this.userRepo.findOne({
      where: { id_usuario: Number(id) },
    });

    if (!user) return null;

    const perfil = await this.perfilRepo.findOne({
      where: { id_usuario: user.id_usuario },
    });

    let detalle: PerfilDetalle | null = null;

    if (perfil) {
      detalle = await this.detalleRepo.findOne({
        where: { id_perfil: perfil.id_perfil },
      });
    }

    return {
      ...user,
      perfil,
      perfil_detalle: detalle ?? {},
    };
  }

  async update(id: string, dto: any, token: string) {

    const user = await this.userRepo.findOne({
      where: { id_usuario: Number(id) },
    });

    if (!user) {
      return { message: 'Usuario no encontrado' };
    }

    user.nombre = dto.nombre ?? user.nombre;
    user.telefono = dto.telefono ?? user.telefono;
    user.email = dto.email ?? user.email;
    user.direccion = dto.direccion ?? user.direccion;
    user.foto = dto.foto ?? user.foto;

    await this.userRepo.save(user);

    return {
      message: 'Usuario actualizado',
      user,
    };
  }

  async remove(id: string, token: string) {

    await this.userRepo.delete(id);

    return { message: 'Usuario eliminado' };
  }
}