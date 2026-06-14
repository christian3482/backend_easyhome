import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Pago } from './pagos.entity';
import { Reserva } from '../reservas/reserva.entity';
import { CreatePagoDto } from './dto/create-pago.dto';

@Injectable()
export class PagosService {

  constructor(
    @InjectRepository(Pago)
    private pagoRepo: Repository<Pago>,

    @InjectRepository(Reserva)
    private reservaRepo: Repository<Reserva>,
  ) {}

  async crearPago(dto: CreatePagoDto) {

    // 🔍 BUSCAR RESERVA
    const reserva = await this.reservaRepo.findOne({
      where: { id: Number(dto.reserva_id) },
    });

    if (!reserva) {
      throw new NotFoundException('Reserva no encontrada');
    }

    // 💳 CREAR PAGO
    const pago = this.pagoRepo.create({
      reserva_id: Number(dto.reserva_id),
      monto: dto.monto,
      metodo: dto.metodo,
      estado: 'pagado'
    });

    await this.pagoRepo.save(pago);

    // 🏠 ACTUALIZAR RESERVA
    reserva.estado = 'confirmado';
    await this.reservaRepo.save(reserva);

    return pago;
  }
}