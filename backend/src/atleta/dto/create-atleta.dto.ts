import { IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateAtletaDto {
  @IsInt()
  @IsPositive()
  dni: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  tiempo?: string; // ej. "00:45:33"

  @IsInt()
  @IsPositive()
  posicion: number;

  @IsInt()
  @IsPositive()
  ciudadId: number;
}
