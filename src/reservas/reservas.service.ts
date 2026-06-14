import {
  Injectable,
  BadRequestException,
  ForbiddenException,
  NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Reserva } from './reserva.entity';
import { Propiedad } from '../propiedades/propiedades.entity';

@Injectable()
export class ReservasService {

  constructor(
    @InjectRepository(Reserva)
    private reservaRepo: Repository<Reserva>,

    @InjectRepository(Propiedad)
    private propiedadRepo: Repository<Propiedad>,
  ) {}

  async create(reserva: any) {

    const {
      propiedad_id,
      fecha_inicio,
      fecha_fin,
      usuario_id
    } = reserva;

    const inicio = new Date(fecha_inicio);
    const fin = new Date(fecha_fin);

    if (inicio >= fin) {
      throw new BadRequestException('Fechas inválidas');
    }

    /// 🔥 VALIDAR DISPONIBILIDAD
    const ocupadas = await this.reservaRepo.find({
      where: { propiedad_id: Number(propiedad_id) },
    });

    const conflicto = ocupadas.some(r => {
      const rInicio = new Date(r.fecha_inicio);
      const rFin = new Date(r.fecha_fin);
      return inicio <= rFin && fin >= rInicio && r.estado !== 'cancelado';
    });

    if (conflicto) {
      throw new BadRequestException('Fechas no disponibles');
    }

    /// 🔥 OBTENER PROPIEDAD
    const propiedad = await this.propiedadRepo.findOne({
      where: { id: Number(propiedad_id) },
    });

    if (!propiedad) {
      throw new NotFoundException('Propiedad no encontrada');
    }

    const noches = Math.ceil(
      (fin.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24)
    );

    const total = noches * propiedad.precio;

    const nuevaReserva = this.reservaRepo.create({
      propiedad_id: Number(propiedad_id),
      usuario_id: Number(usuario_id),
      fecha_inicio: inicio,
      fecha_fin: fin,
      total,
      estado: 'pendiente'
    });

    return await this.reservaRepo.save(nuevaReserva);
  }

  async getReservasUsuario(usuario_id: string) {
    return await this.reservaRepo.find({
      where: { usuario_id: Number(usuario_id) },
    });
  }

  async getReservasPropiedades(usuario_id: string) {

    const propiedades = await this.propiedadRepo.find({
      where: { usuario_id: Number(usuario_id) },
    });

    if (propiedades.length === 0) return [];

    const ids = propiedades.map(p => p.id);

    return await this.reservaRepo.find({
      where: ids.map(id => ({ propiedad_id: id })),
    });
  }

  async updateEstado(id: string, dto: any, userId: string) {

    const reserva = await this.reservaRepo.findOne({
      where: { id: Number(id) },
    });

    if (!reserva) {
      throw new NotFoundException('Reserva no encontrada');
    }

    const propiedad = await this.propiedadRepo.findOne({
      where: { id: reserva.propiedad_id },
    });

    if (!propiedad || propiedad.usuario_id !== Number(userId)) {
      throw new ForbiddenException('No autorizado');
    }

    reserva.estado = dto.estado;

    return await this.reservaRepo.save(reserva);
  }

  async cancelarReserva(id: string, userId: string) {

    const reserva = await this.reservaRepo.findOne({
      where: { id: Number(id) },
    });

    if (!reserva) {
      throw new NotFoundException('Reserva no encontrada');
    }

    if (reserva.usuario_id !== Number(userId)) {
      throw new ForbiddenException('No puedes cancelar esta reserva');
    }

    reserva.estado = 'cancelado';

    return await this.reservaRepo.save(reserva);
  }
}
