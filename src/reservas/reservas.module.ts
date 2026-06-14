import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ReservasController } from './reservas.controller';
import { ReservasService } from './reservas.service';

import { Reserva } from './reserva.entity';
import { Propiedad } from '../propiedades/propiedades.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reserva, Propiedad])],
  controllers: [ReservasController],
  providers: [ReservasService]
})
export class ReservasModule {}