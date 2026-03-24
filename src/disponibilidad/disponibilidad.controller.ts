import { Controller, Post, Body } from '@nestjs/common';
import { DisponibilidadService } from './disponibilidad.service';
import { VerificarDisponibilidadDto } from './dto/verificar-disponibilidad.dto';

@Controller('disponibilidad')
export class DisponibilidadController {

  constructor(private readonly disponibilidadService: DisponibilidadService) {}

  @Post('verificar')
  verificar(@Body() dto: VerificarDisponibilidadDto) {

    return this.disponibilidadService.verificar(
      dto.propiedad_id,
      dto.fecha_inicio,
      dto.fecha_fin
    );

  }

}