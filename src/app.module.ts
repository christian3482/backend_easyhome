import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { PropiedadesModule } from './propiedades/propiedades.module';
import { ReservasModule } from './reservas/reservas.module';
import { PagosModule } from './pagos/pagos.module';
import { MensajesModule } from './mensajes/mensajes.module';
import { DisponibilidadModule } from './disponibilidad/disponibilidad.module';
import { ImagenesModule } from './imagenes/imagenes.module';
import { SupabaseModule } from './supabase/supabase.module';
import { CommonModule } from './common/common.module';
import { PerfilDetalleModule } from './perfil_detalle/perfil_detalle.module';
import { FavoritosController } from './favoritos/favoritos.controller';
import { FavoritosModule } from './favoritos/favoritos.module';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true,
    }),AuthModule, UsersModule, PropiedadesModule, ReservasModule, PagosModule, MensajesModule, DisponibilidadModule, ImagenesModule, SupabaseModule, CommonModule, PerfilDetalleModule, FavoritosModule],
  controllers: [AppController, FavoritosController],
  providers: [AppService],
})
export class AppModule {}
