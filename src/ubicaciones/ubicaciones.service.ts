import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Ubicacion } from './ubicaciones.entity';

@Injectable()
export class UbicacionesService {

  constructor(
    @InjectRepository(Ubicacion)
    private ubicacionRepo: Repository<Ubicacion>,
  ) {}

  async crearUbicacion(data: any) {

    const nuevaUbicacion = this.ubicacionRepo.create(data);

    return await this.ubicacionRepo.save(nuevaUbicacion);
  }

  async obtenerUbicacion(propiedad_id: string) {

    const ubicacion = await this.ubicacionRepo.findOne({
      where: { propiedad_id: Number(propiedad_id) },
    });

    return ubicacion;
  }
}