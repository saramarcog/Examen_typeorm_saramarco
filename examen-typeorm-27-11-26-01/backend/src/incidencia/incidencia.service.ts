import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incidencia } from '../incidencia/entities/incidencia.entity';
import { Articulo } from '../articulo/entities/articulo.entity'
@Injectable()
export class IncidenciaService {
    constructor(
            @InjectRepository(Articulo) private readonly articulos: Repository<Articulo>,
             @InjectRepository(Incidencia) private readonly incidencias: Repository<Incidencia>
        ){}
    
            crearIncidencia(descripcion: string, prioridad:number , articuloId: number){
                const incidencia = this.incidencias.create({descripcion, prioridad , articulo: {id : articuloId}});
                return this.incidencias.save(incidencia);
            }
    

            async modificarPrioridad(incidenciaId : number, prioridad: number){
                await this.incidencias.update(incidenciaId, {prioridad})
                return this.incidencias.findOneBy({id: incidenciaId})
            }

            listarPorArticulo(articuloId:number){
                this.incidencias
                .createQueryBuilder('inc')
                .innerJoinAndSelect('inc.articulo', 'a')
                .where('inc.articulo = :articuloId', {articuloId})
                .orderBy('inc.id', 'ASC')
                .getMany();
            }

            async eliminarIncidencia(incidenciaId: number){
                await this.incidencias.delete(incidenciaId)
            }

            



}
