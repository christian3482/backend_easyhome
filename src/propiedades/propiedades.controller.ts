import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { Query } from '@nestjs/common';
import { PropiedadesService } from './propiedades.service';
import { CreatePropiedadDto } from './dto/create-propiedad.dto';
import { UpdatePropiedadDto } from './dto/update-propiedad.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { AuthGuard } from '../auth/auth.guard';

@Controller('propiedades')
@UseGuards(AuthGuard, RolesGuard) 
export class PropiedadesController {
  constructor(private readonly propiedadesService: PropiedadesService) {}

  @Get()
  findAll(@Query('usuario_id') usuarioId: string) {
  if (usuarioId) {
    return this.propiedadesService.findByUsuario(usuarioId);
  }
  return this.propiedadesService.findAll();
}

  @Get(':id')
  @Roles('anfitrion')
  findOne(@Param('id') id: string) {
    return this.propiedadesService.findOne(id);
  }

  @Post()
  @Roles('anfitrion')
  create(@Body() dto: CreatePropiedadDto, @Req() req) {
    return this.propiedadesService.create({
      ...dto,
      usuario_id: req.user.id, // 🔥 SEGURO
    });
  }

  @Patch(':id')
  @Roles('anfitrion')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePropiedadDto,
  ) {
    return this.propiedadesService.update(id, dto);
  }

  @Delete(':id')
  @Roles('anfitrion')
  remove(@Param('id') id: string) {
    return this.propiedadesService.remove(id);
  }
}