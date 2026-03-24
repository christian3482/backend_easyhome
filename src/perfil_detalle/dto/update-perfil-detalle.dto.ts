import { PartialType } from '@nestjs/mapped-types';
import { CreatePerfilDetalleDto } from './create-perfil-detalle.dto';

export class UpdatePerfilDetalleDto extends PartialType(CreatePerfilDetalleDto) {}