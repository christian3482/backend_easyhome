import { IsString, IsOptional, IsEmail } from 'class-validator';

export class CreateUserDto {

  @IsString()
  nombre: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsString()
  foto?: string;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsString()
  rol: string;
}