import { IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePagoDto {

  @Type(() => Number)
  @IsNumber()
  reserva_id: number;

  @Type(() => Number)
  @IsNumber()
  monto: number;

  @IsString()
  metodo: string;
}