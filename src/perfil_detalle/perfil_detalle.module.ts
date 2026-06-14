import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PerfilDetalleService } from './perfil_detalle.service';
import { PerfilDetalleController } from './perfil_detalle.controller';
import { PerfilDetalle } from './perfil_detalle.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PerfilDetalle])],
  providers: [PerfilDetalleService],
  controllers: [PerfilDetalleController]
})
export class PerfilDetalleModule {}
