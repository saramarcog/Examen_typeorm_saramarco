import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incidencia } from '../incidencia/entities/incidencia.entity';
import { Articulo } from './entities/articulo.entity';
@Injectable()
export class ArticuloService {
    constructor(
        @InjectRepository(Articulo) private readonly articulos: Repository<Articulo>,
         @InjectRepository(Incidencia) private readonly incidencias: Repository<Incidencia>
    ){}

        crearArticulo(nombre: string, stock:number  ){
            const articulo = this.articulos.create({nombre, stock})
            return this.articulos.save(articulo);
        }

        
    
}
