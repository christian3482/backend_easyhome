import {
  Controller,
  Post,
  Body,
  UseGuards
} from '@nestjs/common';

import { PagosService } from './pagos.service';
import { CreatePagoDto } from './dto/create-pago.dto';

import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('pagos')
@UseGuards(AuthGuard, RolesGuard)
export class PagosController {

  constructor(private readonly pagosService: PagosService) {}

  @Post()
  @Roles('huesped')
  crearPago(@Body() dto: CreatePagoDto) {
    return this.pagosService.crearPago(dto);
  }
}