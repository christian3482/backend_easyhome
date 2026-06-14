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
import { CommonModule } from './common/common.module';
import { PerfilDetalleModule } from './perfil_detalle/perfil_detalle.module';
import { FavoritosController } from './favoritos/favoritos.controller';
import { FavoritosModule } from './favoritos/favoritos.module';

// 👇 IMPORTANTE
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'localhost',
      port: 1433,
      username: 'sa', 
      password: 'DAR123us',
      database: 'EasyHome',
      options: {
        encrypt: false, 
        trustServerCertificate: true,
      },
      autoLoadEntities: true,
      synchronize: false,
    }),

    AuthModule,
    UsersModule,
    PropiedadesModule,
    ReservasModule,
    PagosModule,
    MensajesModule,
    DisponibilidadModule,
    ImagenesModule,
    CommonModule,
    PerfilDetalleModule,
    FavoritosModule,
  ],
  controllers: [AppController, FavoritosController],
  providers: [AppService],
})
export class AppModule { }