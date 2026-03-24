import { IsUUID, IsDateString } from 'class-validator';

export class VerificarDisponibilidadDto {

  @IsUUID()
  propiedad_id: string;

  @IsDateString()
  fecha_inicio: string;

  @IsDateString()
  fecha_fin: string;

}