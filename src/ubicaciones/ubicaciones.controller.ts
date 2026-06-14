import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Req,
  UseGuards
} from '@nestjs/common';

import { UbicacionesService } from './ubicaciones.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('ubicaciones')
export class UbicacionesController {

  constructor(private readonly ubicacionesService: UbicacionesService) {}

  @UseGuards(AuthGuard)
  @Post()
  crear(@Body() dto: CreateUbicacionDto, @Req() req) {
    return this.ubicacionesService.crearUbicacion(dto);
  }

  @UseGuards(AuthGuard)
  @Get(':propiedad_id')
  obtener(@Param('propiedad_id') id: string, @Req() req) {
    return this.ubicacionesService.obtenerUbicacion(id);
  }
}