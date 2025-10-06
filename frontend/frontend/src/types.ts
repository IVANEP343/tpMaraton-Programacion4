export interface Ciudad {
  id: number;
  nombre: string;
}

export interface Atleta {
  id: number;
  dni: number;
  nombre: string;
  tiempo: string | null;
  posicion: number;
  ciudad: string; // la API devuelve el nombre, no el id
}

// Para crear/editar desde formularios:
export interface CreateCiudadDto { nombre: string; }

export interface CreateAtletaDto {
  dni: number;
  nombre: string;
  tiempo?: string;
  posicion: number;
  ciudadId: number;
}

export type UpdateAtletaDto = Partial<CreateAtletaDto>;
