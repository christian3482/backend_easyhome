import { IsString, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePerfilDetalleDto {

  @Type(() => Number)
  @IsString()
  id_perfil!: string;

  @IsOptional()
  @IsString()
  viaje_sueno?: string;

  @IsOptional()
  @IsString()
  profesion?: string;

  @IsOptional()
  @IsString()
  escuela?: string;

  @IsOptional()
  @IsString()
  ubicacion?: string;

  @IsOptional()
  @IsString()
  habilidad?: string;

  @IsOptional()
  @IsString()
  idiomas?: string;

  @IsOptional()
  @IsString()
  foto?: string;
}