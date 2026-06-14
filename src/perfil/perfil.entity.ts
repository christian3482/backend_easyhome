import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('perfil')
export class Perfil {

  @PrimaryGeneratedColumn()
  id_perfil: number;

  @Column()
  id_usuario: number;

  @Column({ nullable: true })
  telefono: string;

  @Column({ nullable: true })
  direccion: string;

  @Column({ nullable: true })
  foto: string;
}