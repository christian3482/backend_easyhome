import {
  Controller,
  Post,
  Get,
  Param,
  UseGuards,
  Req
} from '@nestjs/common';

import { FavoritosService } from './favoritos.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('favoritos')
@UseGuards(AuthGuard)
export class FavoritosController {

  constructor(private readonly service: FavoritosService) {}

  @Post(':propiedadId')
  toggle(@Param('propiedadId') id: string, @Req() req) {
    return this.service.toggle(
      req.user.id,
      id
    );
  }

  @Get()
  get(@Req() req) {
    return this.service.getByUser(
      req.user.id
    );
  }
}