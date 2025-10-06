import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Atleta } from './entities/atleta.entity';
import { Ciudad } from '../ciudad/ciudad.entity';
import { CreateAtletaDto } from './dto/create-atleta.dto';
import { UpdateAtletaDto } from './dto/update-atleta.dto';

const toResponse = (a: Atleta) => ({
  id: a.id,
  dni: a.dni,
  nombre: a.nombre,
  tiempo: a.tiempo,
  posicion: a.posicion,
  ciudad: a.ciudad?.nombre ?? null,
});

@Injectable()
export class AtletaService {
  constructor(
    @InjectRepository(Atleta) private readonly atletaRepo: Repository<Atleta>,
    @InjectRepository(Ciudad) private readonly ciudadRepo: Repository<Ciudad>,
  ) {}

  async create(dto: CreateAtletaDto) {
    const existe = await this.atletaRepo.findOne({ where: { dni: dto.dni } });
    if (existe) throw new BadRequestException('El DNI ya existe');

    const ciudad = await this.ciudadRepo.findOne({ where: { id: dto.ciudadId } });
    if (!ciudad) throw new NotFoundException('Ciudad no encontrada');

    const entity = this.atletaRepo.create({
      dni: dto.dni,
      nombre: dto.nombre,
      tiempo: dto.tiempo ?? null,
      posicion: dto.posicion,
      ciudadId: dto.ciudadId,
      ciudad,
    });

    const saved = await this.atletaRepo.save(entity);
    const fresh = await this.atletaRepo.findOne({ where: { id: saved.id } });
    return toResponse(fresh!);
  }

  async findAll() {
    const list = await this.atletaRepo.find(); // eager trae ciudad
    return list.map(toResponse);
  }

  async findOne(id: number) {
    const a = await this.atletaRepo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Atleta no encontrado');
    return toResponse(a);
  }

  async update(id: number, dto: UpdateAtletaDto) {
    const current = await this.atletaRepo.findOne({ where: { id } });
    if (!current) throw new NotFoundException('Atleta no encontrado');

    
    if (dto.dni && dto.dni !== current.dni) {
      const clash = await this.atletaRepo.findOne({ where: { dni: dto.dni } });
      if (clash) throw new BadRequestException('El DNI ya existe');
      current.dni = dto.dni;
    }

    if (dto.nombre !== undefined) current.nombre = dto.nombre;
    if (dto.tiempo !== undefined) current.tiempo = dto.tiempo ?? null;
    if (dto.posicion !== undefined) current.posicion = dto.posicion;


    if (dto.ciudadId !== undefined) {
      const ciudad = await this.ciudadRepo.findOne({ where: { id: dto.ciudadId } });
      if (!ciudad) throw new NotFoundException('Ciudad no encontrada');
      current.ciudadId = dto.ciudadId;
      current.ciudad = ciudad; // importante para refrescar la relación
    }

    await this.atletaRepo.save(current);
    const fresh = await this.atletaRepo.findOne({ where: { id } });
    return toResponse(fresh!);
  }

  async remove(id: number) {
    const a = await this.atletaRepo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Atleta no encontrado');
    await this.atletaRepo.remove(a);
    return { deleted: true };
  }
}
