import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UbicacionesService } from './ubicaciones.service';
import { Ubicacion } from './ubicaciones.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ubicacion])],
  providers: [UbicacionesService],
  exports: [UbicacionesService],
})
export class UbicacionesModule {}
