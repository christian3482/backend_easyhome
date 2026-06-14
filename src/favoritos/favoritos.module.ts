import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FavoritosService } from './favoritos.service';
import { FavoritosController } from './favoritos.controller';

import { Favorito } from './favoritos.entity';
import { Propiedad } from '../propiedades/propiedades.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Favorito, Propiedad])],
  controllers: [FavoritosController],
  providers: [FavoritosService],
  exports: [FavoritosService],
})
export class FavoritosModule {}