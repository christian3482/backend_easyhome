import { IsDateString, IsNumberString } from 'class-validator';

export class CreateReservaDto {

  @IsNumberString()
  propiedad_id: string;

  @IsDateString()
  fecha_inicio: string;

  @IsDateString()
  fecha_fin: string;
}