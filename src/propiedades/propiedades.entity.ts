import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('propiedades')
export class Propiedad {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column()
  direccion: string;

  @Column('decimal')
  precio: number;

  @Column()
  usuario_id: number;

  @Column({ default: false })
  publicado: boolean;

  @Column({ type: 'float', nullable: true })
  latitud: number;

  @Column({ type: 'float', nullable: true })
  longitud: number;

  @Column({ nullable: true })
  imagen: string;
}