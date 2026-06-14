import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('reservas')
export class Reserva {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  propiedad_id: number;

  @Column()
  usuario_id: number;

  @Column()
  fecha_inicio: Date;

  @Column()
  fecha_fin: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  @Column({ default: 'pendiente' })
  estado: string;
}