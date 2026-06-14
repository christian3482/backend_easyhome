import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersController } from './users.controller';
import { UsersService } from './users.service';

import { User } from './user.entity';
import { Perfil } from '../perfil/perfil.entity';
import { PerfilDetalle } from '../perfil_detalle/perfil_detalle.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Perfil, PerfilDetalle])
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}