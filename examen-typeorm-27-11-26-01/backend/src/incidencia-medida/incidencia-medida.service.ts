import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IncidenciaMedida } from './incidencia-medida.entity';
import { MedidaCorrectiva } from '../medida-correctiva/entities/medida-correctiva.entity';
import { Incidencia } from '../incidencia/entities/incidencia.entity';
@Injectable()
export class IncidenciaMedidaService {
     constructor(
                @InjectRepository(IncidenciaMedida) private readonly articulos: Repository<IncidenciaMedida>,
                 @InjectRepository(Incidencia) private readonly incidencias: Repository<Incidencia>,
                 @InjectRepository(MedidaCorrectiva) private readonly medidas: Repository<MedidaCorrectiva>
            ){}


    crearMedidaCorrectiva(nombre: string){
                const medida = this.medidas.create({nombre});
                return this.medidas.save(medida);
            }
}
