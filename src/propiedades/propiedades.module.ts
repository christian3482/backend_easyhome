import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PropiedadesController } from './propiedades.controller';
import { PropiedadesService } from './propiedades.service';
import { Propiedad } from './propiedades.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Propiedad])], 
  controllers: [PropiedadesController],
  providers: [PropiedadesService]
})
export class PropiedadesModule {}
