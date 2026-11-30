import { Controller } from '@nestjs/common';
import { IncidenciaMedidaService } from './incidencia-medida.service';
import { Body, Post, } from '@nestjs/common';
@Controller('incidencia-medida')
export class IncidenciaMedidaController {
    constructor(private readonly service: IncidenciaMedidaService){}

    @Post('medidas-correctivas')
            crear(@Body() datos : {nombre:string}){
                return this.service.crearMedidaCorrectiva(datos.nombre);
            }

    
}
