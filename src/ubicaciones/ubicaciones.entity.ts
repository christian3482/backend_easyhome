import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('ubicaciones')
export class Ubicacion {

  @PrimaryGeneratedColumn()
  id_ubicacion: number;

  @Column()
  propiedad_id: number;

  @Column()
  ciudad!: string;

  @Column()
  pais!: string;
  
  @Column({ nullable: true })
  latitud: string;

  @Column({ nullable: true })
  longitud: string;

  @Column({ nullable: true })
  direccion: string;
}