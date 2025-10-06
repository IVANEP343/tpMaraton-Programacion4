import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ciudad } from './ciudad.entity';
import { CreateCiudadDto } from './dto/create-ciudad.dto';
import { UpdateCiudadDto } from './dto/update-ciudad.dto';

@Injectable()
export class CiudadService {
  constructor(
    @InjectRepository(Ciudad)
    private readonly ciudadRepo: Repository<Ciudad>,
  ) {}

  async create(dto: CreateCiudadDto) {
    const entity = this.ciudadRepo.create(dto);
    return this.ciudadRepo.save(entity);
  }

  findAll() {
    return this.ciudadRepo.find();
  }

  async findOne(id: number) {
    const ciudad = await this.ciudadRepo.findOne({ where: { id } });
    if (!ciudad) throw new NotFoundException('Ciudad no encontrada');
    return ciudad;
  }

  async update(id: number, dto: UpdateCiudadDto) {
    const toUpdate = await this.ciudadRepo.preload({ id, ...dto });
    if (!toUpdate) throw new NotFoundException('Ciudad no encontrada');
    return this.ciudadRepo.save(toUpdate);
  }

  async remove(id: number) {
    const ciudad = await this.ciudadRepo.findOne({ where: { id } });
    if (!ciudad) throw new NotFoundException('Ciudad no encontrada');
    await this.ciudadRepo.remove(ciudad);
    return { deleted: true };
  }
}
