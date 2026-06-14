import { IsNumber, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class VerificarDisponibilidadDto {

  @Type(() => Number)
  @IsNumber()
  propiedad_id: number;

  @IsDateString()
  fecha_inicio: string;

  @IsDateString()
  fecha_fin: string;
}