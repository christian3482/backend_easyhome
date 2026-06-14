import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Favorito } from './favoritos.entity';
import { Propiedad } from '../propiedades/propiedades.entity';

@Injectable()
export class FavoritosService {

  constructor(
    @InjectRepository(Favorito)
    private favoritoRepo: Repository<Favorito>,

    @InjectRepository(Propiedad)
    private propiedadRepo: Repository<Propiedad>,
  ) {}

  async toggle(usuario_id: string, propiedad_id: string) {

    const existe = await this.favoritoRepo.findOne({
      where: {
        usuario_id: Number(usuario_id),
        propiedad_id: Number(propiedad_id),
      },
    });

    /// ❌ SI EXISTE → ELIMINAR
    if (existe) {
      await this.favoritoRepo.remove(existe);
      return { eliminado: true };
    }

    /// ✅ SI NO → CREAR
    const nuevo = this.favoritoRepo.create({
      usuario_id: Number(usuario_id),
      propiedad_id: Number(propiedad_id),
    });

    return await this.favoritoRepo.save(nuevo);
  }

  /// 🔥 OBTENER FAVORITOS CON PROPIEDADES
  async getByUser(usuario_id: string) {

    const favoritos = await this.favoritoRepo.find({
      where: { usuario_id: Number(usuario_id) },
    });

    const propiedadesIds = favoritos.map(f => f.propiedad_id);

    if (propiedadesIds.length === 0) return [];

    const propiedades = await this.propiedadRepo.findByIds(propiedadesIds);

    return propiedades;
  }
}