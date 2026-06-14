import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not } from 'typeorm';

import { Reserva } from '../reservas/reserva.entity';

@Injectable()
export class DisponibilidadService {

  constructor(
    @InjectRepository(Reserva)
    private reservaRepo: Repository<Reserva>,
  ) {}

  async verificar(propiedad_id: number, inicio: string, fin: string) {

    const reservas = await this.reservaRepo.find({
      where: {
        propiedad_id,
        estado: Not('cancelado'),
      },
    });

    const nuevaInicio = new Date(inicio);
    const nuevaFin = new Date(fin);

    const conflicto = reservas.some((reserva) => {

      const inicioExistente = new Date(reserva.fecha_inicio);
      const finExistente = new Date(reserva.fecha_fin);

      return nuevaInicio <= finExistente && nuevaFin >= inicioExistente;
    });

    return conflicto
      ? {
          disponible: false,
          message: 'La propiedad ya está reservada en esas fechas',
        }
      : {
          disponible: true,
          message: 'Propiedad disponible',
        };
  }
}