import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('favoritos')
export class Favorito {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  usuario_id: number;

  @Column()
  propiedad_id: number;
}