import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Unique,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Ciudad } from '../../ciudad/ciudad.entity';

@Entity('atletas')
@Unique('UQ_atleta_dni', ['dni'])
export class Atleta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  dni: number;

  @Column({ type: 'nvarchar', length: 120 })
  nombre: string;

  // formato libre (p.ej. "00:45:33")
  @Column({ type: 'nvarchar', length: 10, nullable: true })
  tiempo: string | null;

  @Column({ type: 'int' })
  posicion: number;

  // FK a Ciudad
  @Column()
  ciudadId: number;

  @ManyToOne(() => Ciudad, {
    eager: true,
    nullable: false,
    onDelete: 'NO ACTION',
  })
  @JoinColumn({ name: 'ciudadId' })
  ciudad: Ciudad;
}
