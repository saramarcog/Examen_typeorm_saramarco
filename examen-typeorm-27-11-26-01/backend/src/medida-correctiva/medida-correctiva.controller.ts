import { Controller } from '@nestjs/common';
import { MedidaCorrectivaService } from './medida-correctiva.service';
import { Body, Post } from '@nestjs/common';
@Controller('medida-correctiva')
export class MedidaCorrectivaController {
    constructor(private readonly service: MedidaCorrectivaService){}
    /*
        @Post('articulos')
        crear(@Body() datos : {nombre:string, stock:number}){
            return this.service.crearMedida(datos.nombre, datos.stock)
        }*/
}
