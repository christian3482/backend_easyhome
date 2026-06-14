import {
  Injectable,
  ForbiddenException,
  NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Propiedad } from './propiedades.entity';
import { CreatePropiedadDto } from './dto/create-propiedad.dto';
import { UpdatePropiedadDto } from './dto/update-propiedad.dto';

@Injectable()
export class PropiedadesService {

  constructor(
    @InjectRepository(Propiedad)
    private propiedadRepo: Repository<Propiedad>,
  ) {}

  async findAll() {
    return await this.propiedadRepo.find();
  }

  async findOne(id: string, userId: string) {

    const propiedad = await this.propiedadRepo.findOne({
      where: { id: Number(id) },
    });

    if (!propiedad) {
      throw new NotFoundException('Propiedad no encontrada');
    }

    // 🔥 VALIDAR PROPIETARIO
    if (propiedad.usuario_id !== Number(userId)) {
      throw new ForbiddenException('No tienes acceso a esta propiedad');
    }

    return propiedad;
  }

  async create(dto: CreatePropiedadDto) {

    const nueva = this.propiedadRepo.create({
      ...dto,
      usuario_id: Number(dto.usuario_id),
    });

    return await this.propiedadRepo.save(nueva);
  }

  async update(id: string, dto: UpdatePropiedadDto, userId: string) {

    const propiedad = await this.findOne(id, userId);

    Object.assign(propiedad, dto);

    return await this.propiedadRepo.save(propiedad);
  }

  async remove(id: string, userId: string) {

    const propiedad = await this.findOne(id, userId);

    await this.propiedadRepo.remove(propiedad);

    return { message: 'Propiedad eliminada correctamente' };
  }

  async findAllPublicadas() {
    return await this.propiedadRepo.find({
      where: { publicado: true },
    });
  }

  async findByUsuario(usuarioId: string) {
    return await this.propiedadRepo.find({
      where: { usuario_id: Number(usuarioId) },
    });
  }
}