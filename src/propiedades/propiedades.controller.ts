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
  Query,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import { diskStorage } from 'multer';
import { extname } from 'path';

import { FileInterceptor } from '@nestjs/platform-express';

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
  findOne(@Param('id') id: string, @Req() req) {

    console.log("USER >>>", req.user);

    return this.propiedadesService.findOne(id, req.user.id);
  }

  @Post()
  @Roles('anfitrion')
  create(@Body() dto: CreatePropiedadDto, @Req() req) {

    return this.propiedadesService.create({
      ...dto,
      usuario_id: req.user.id,
    });
  }

  @Patch(':id')
  @Roles('anfitrion')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePropiedadDto,
    @Req() req,
  ) {

    return this.propiedadesService.update(id, dto, req.user.id);
  }

  @Delete(':id')
  @Roles('anfitrion')
  remove(@Param('id') id: string, @Req() req) {

    return this.propiedadesService.remove(id, req.user.id);
  }

  // ==============================
  // SUBIR IMAGEN
  // ==============================

  @Post('upload-image')
  @Roles('anfitrion')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/propiedades',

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
  uploadImage(@UploadedFile() file: Express.Multer.File) {

    console.log("ARCHIVO SUBIDO:");
    console.log(file);

    return {
      message: 'Imagen subida correctamente',
      imagen: file.filename,
    };
  }
}