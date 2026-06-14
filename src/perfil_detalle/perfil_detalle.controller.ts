import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';

import { diskStorage } from 'multer';
import { extname } from 'path';

import { PerfilDetalleService } from './perfil_detalle.service';

import { CreatePerfilDetalleDto } from './dto/create-perfil-detalle.dto';
import { UpdatePerfilDetalleDto } from './dto/update-perfil-detalle.dto';

import { AuthGuard } from '../auth/auth.guard';

@Controller('perfil_detalle')
@UseGuards(AuthGuard)
export class PerfilDetalleController {

  constructor(private readonly service: PerfilDetalleService) {}

  @Post()
  create(@Body() dto: CreatePerfilDetalleDto) {
    return this.service.create(dto);
  }

  @Get(':id_perfil')
  findOne(@Param('id_perfil') id_perfil: string) {
    return this.service.findOne(id_perfil);
  }

  @Patch(':id_perfil')
  update(
    @Param('id_perfil') id_perfil: string,
    @Body() dto: UpdatePerfilDetalleDto,
  ) {
    return this.service.update(id_perfil, dto);
  }

  @Delete(':id_perfil')
  remove(@Param('id_perfil') id_perfil: string) {
    return this.service.remove(id_perfil);
  }

  // ====================================
  // 🔥 SUBIR FOTO PERFIL
  // ====================================

  @Post(':id_perfil/upload-photo')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/perfiles',

        filename: (req, file, callback) => {

          const uniqueName =
            Date.now() +
            '-' +
            Math.round(Math.random() * 1e9);

          callback(
            null,
            uniqueName + extname(file.originalname),
          );
        },
      }),
    }),
  )
  async uploadPhoto(
    @Param('id_perfil') id_perfil: string,
    @UploadedFile() file: Express.Multer.File,
  ) {

    // 🔥 GUARDAR EN BD
    await this.service.update(id_perfil, {
      foto: file.filename,
    });

    return {
      message: 'Foto subida correctamente',
      foto: file.filename,
    };
  }
}