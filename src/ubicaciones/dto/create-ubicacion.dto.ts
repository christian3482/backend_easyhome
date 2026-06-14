import { IsUUID, IsString, IsNumber } from 'class-validator';

export class CreateUbicacionDto {

  @IsUUID()
  propiedad_id!: string;

  @IsString()
  direccion!: string;

  @IsString()
  ciudad!: string;

  @IsString()
  pais!: string;

  @IsNumber()
  latitud!: number;

  @IsNumber()
  longitud!: number;

}