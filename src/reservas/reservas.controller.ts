import {
  Controller, Get, Post, Body, Param, Patch, Delete, Req, UseGuards
} from '@nestjs/common';

import { ReservasService } from './reservas.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateEstadoReservaDto } from './dto/update-estado-reserva.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { AuthGuard } from '../auth/auth.guard';


@Controller('reservas')
@UseGuards(AuthGuard, RolesGuard) // ✅ AQUÍ ESTÁ LA CORRECCIÓN
export class ReservasController {

  constructor(private readonly reservasService: ReservasService) { }

  // huésped crea reserva
  @Post()
  @Roles('huesped')
  create(@Req() req, @Body() dto: CreateReservaDto) {

    return this.reservasService.create({
      ...dto,
      usuario_id: req.user.id
    });
  }

  // huésped ve sus reservas
  @Get('mis-reservas')
  @Roles('huesped')
  getMisReservas(@Req() req) {
    return this.reservasService.getReservasUsuario(req.user.id);
  }

  // anfitrión ve reservas de sus propiedades
  @Get('reservas-propiedades')
  @Roles('anfitrion')
  getReservasPropiedades(@Req() req) {
    return this.reservasService.getReservasPropiedades(req.user.id);
  }

  // anfitrión confirma o rechaza
  @Patch(':id')
  @Roles('anfitrion')
  updateEstado(
    @Param('id') id: string,
    @Body() dto: UpdateEstadoReservaDto
  ) {
    return this.reservasService.updateEstado(id, dto);
  }

  // huésped cancela su reserva
  @Delete(':id')
  @Roles('huesped')
  cancelarReserva(@Param('id') id: string) {
    return this.reservasService.cancelarReserva(id);
  }

}