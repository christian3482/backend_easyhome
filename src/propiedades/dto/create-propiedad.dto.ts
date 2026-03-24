export class CreatePropiedadDto {

  usuario_id: string;
  
  titulo: string;

  descripcion?: string;

  precio: number;

  direccion: string;

  publicado?: boolean;

  latitud?: number;
  
  longitud?: number;

  imagen?: string;

}