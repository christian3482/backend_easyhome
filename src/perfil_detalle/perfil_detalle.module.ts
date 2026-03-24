import { Module } from '@nestjs/common';
import { PerfilDetalleService } from './perfil_detalle.service';
import { PerfilDetalleController } from './perfil_detalle.controller';

@Module({
  providers: [PerfilDetalleService],
  controllers: [PerfilDetalleController]
})
export class PerfilDetalleModule {}
