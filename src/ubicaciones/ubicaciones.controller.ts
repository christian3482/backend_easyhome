import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { UbicacionesService } from './ubicaciones.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';

@Controller('ubicaciones')
export class UbicacionesController {

  constructor(private readonly ubicacionesService: UbicacionesService) {}

  @Post()
  crear(@Body() dto: CreateUbicacionDto) {
    return this.ubicacionesService.crearUbicacion(dto);
  }

  @Get(':propiedad_id')
  obtener(@Param('propiedad_id') id: string) {
    return this.ubicacionesService.obtenerUbicacion(id);
  }

}