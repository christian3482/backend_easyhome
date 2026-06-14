import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PagosController } from './pagos.controller';
import { PagosService } from './pagos.service';

import { Pago } from './pagos.entity';
import { Reserva } from '../reservas/reserva.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pago, Reserva])],
  controllers: [PagosController],
  providers: [PagosService]
})
export class PagosModule {}