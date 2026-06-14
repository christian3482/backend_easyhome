import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PerfilDetalle } from './perfil_detalle.entity';
import { CreatePerfilDetalleDto } from './dto/create-perfil-detalle.dto';
import { UpdatePerfilDetalleDto } from './dto/update-perfil-detalle.dto';

@Injectable()
export class PerfilDetalleService {

  constructor(
    @InjectRepository(PerfilDetalle)
    private detalleRepo: Repository<PerfilDetalle>,
  ) { }

  async create(dto: CreatePerfilDetalleDto) {

    const existing = await this.detalleRepo.findOneBy({
      id_perfil: Number(dto.id_perfil),
    });

    if (existing) return existing;

    const nuevo = this.detalleRepo.create({
      ...dto,
      id_perfil: Number(dto.id_perfil),
    });

    return await this.detalleRepo.save(nuevo);
  }

  async findOne(id_perfil: string) {

    const data = await this.detalleRepo.findOneBy({
      id_perfil: Number(id_perfil),
    });

    if (!data) {
      throw new NotFoundException('Perfil detalle no encontrado');
    }

    return data;
  }

  async update(id_perfil: string, dto: UpdatePerfilDetalleDto) {

    const id = Number(id_perfil);

    const existing = await this.detalleRepo.findOneBy({
      id_perfil: id,
    });

    // 🔥 SI NO EXISTE → CREAR
    if (!existing) {

      const nuevo = this.detalleRepo.create({
        id_perfil: id,
        viaje_sueno: dto.viaje_sueno,
        profesion: dto.profesion,
        escuela: dto.escuela,
        ubicacion: dto.ubicacion,
        habilidad: dto.habilidad,
        idiomas: dto.idiomas,
        foto: dto.foto,
      });

      return await this.detalleRepo.save(nuevo);
    }

    // 🔥 UPDATE (SIN MERGE AUTOMÁTICO)
    existing.viaje_sueno = dto.viaje_sueno ?? existing.viaje_sueno;
    existing.profesion = dto.profesion ?? existing.profesion;
    existing.escuela = dto.escuela ?? existing.escuela;
    existing.ubicacion = dto.ubicacion ?? existing.ubicacion;
    existing.habilidad = dto.habilidad ?? existing.habilidad;
    existing.idiomas = dto.idiomas ?? existing.idiomas;
    existing.foto = dto.foto ?? existing.foto;

    return await this.detalleRepo.save(existing);
  }

  async remove(id_perfil: string) {

    const existing = await this.detalleRepo.findOneBy({
      id_perfil: Number(id_perfil),
    });

    if (!existing) {
      throw new NotFoundException('Perfil detalle no encontrado');
    }

    await this.detalleRepo.remove(existing);

    return { message: 'Perfil detalle eliminado correctamente' };
  }
}