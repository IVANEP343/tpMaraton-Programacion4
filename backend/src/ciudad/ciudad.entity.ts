import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity('ciudades')
@Unique('UQ_ciudad_nombre', ['nombre'])
export class Ciudad {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 100 })
  nombre: string;
}
