import { Controller } from '@nestjs/common';
import { ArticuloService } from './articulo.service';
import { Body, Post } from '@nestjs/common';
@Controller('articulo')
export class ArticuloController {
    constructor(private readonly service: ArticuloService){}

    @Post('articulos')
    crear(@Body() datos : {nombre:string, stock:number}){
        return this.service.crearArticulo(datos.nombre, datos.stock)
    }
    /*curl -fsS -X POST "http://localhost:3000/articulos" \
        -H ('Content-Type: application/json' \
        -d '{"nombre":"Botella Térmica","stock":30}' */





    
}
