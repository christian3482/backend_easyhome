import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('perfil_detalle')
export class PerfilDetalle {

  @PrimaryGeneratedColumn()
  id_detalle: number;

  @Column()
  id_perfil: number;

  @Column({ nullable: true })
  viaje_sueno: string;

  @Column({ nullable: true })
  profesion: string;

  @Column({ nullable: true })
  escuela: string;

  @Column({ nullable: true })
  ubicacion: string;

  @Column({ nullable: true })
  habilidad: string;

  @Column({ nullable: true })
  idiomas: string;

  @Column({ nullable: true })
  foto: string;
}