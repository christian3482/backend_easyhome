import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class RegisterDto {

  @IsNotEmpty()
  nombre!: string;

  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @MinLength(6)
  password!: string;

  @IsOptional()
  telefono?: string;

  @IsOptional()
  direccion?: string;

  @IsOptional() 
  rol?: string;
}