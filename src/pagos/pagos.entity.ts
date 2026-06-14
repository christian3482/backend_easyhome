import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('pagos')
export class Pago {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  reserva_id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column()
  metodo: string;

  @Column({ default: 'pagado' })
  estado: string;
}