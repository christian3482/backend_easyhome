import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PerfilDetalleService } from './perfil_detalle.service';
import { CreatePerfilDetalleDto } from './dto/create-perfil-detalle.dto';
import { UpdatePerfilDetalleDto } from './dto/update-perfil-detalle.dto';

@Controller('perfil_detalle')
export class PerfilDetalleController {

  constructor(private readonly service: PerfilDetalleService) {}

  @Post()
  create(@Body() dto: CreatePerfilDetalleDto) {
    return this.service.create(dto);
  }

  @Get(':usuario_id')
  findOne(@Param('usuario_id') usuario_id: string) {
    return this.service.findOne(usuario_id);
  }

  @Patch(':usuario_id')
  update(
    @Param('usuario_id') usuario_id: string,
    @Body() dto: UpdatePerfilDetalleDto,
  ) {
    return this.service.update(usuario_id, dto);
  }

  @Delete(':usuario_id')
  remove(@Param('usuario_id') usuario_id: string) {
    return this.service.remove(usuario_id);
  }
}
