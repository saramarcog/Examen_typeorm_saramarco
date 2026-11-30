import { Controller } from '@nestjs/common';
import { IncidenciaService } from './incidencia.service';
import { Body, Post, Param , Patch, Get, Delete} from '@nestjs/common';
import { HttpCode } from '@nestjs/common';
@Controller('incidencia')
export class IncidenciaController {
    constructor(private readonly service: IncidenciaService){}
    
        @Post('articulos/:articuloId/incidencia')
        crear(@Param('articuloId') articuloId:number ,@Body() datos : {descripcion:string, prioridad:number}){
            return this.service.crearIncidencia(datos.descripcion, datos.prioridad, Number(articuloId))
        }
        
        @Patch('incidencia/:incidenciaId')
        modificarPrioridad(@Param('incidenciaId') incidenciaId: string, @Body() datos :{ prioridad:number}){
            return this.service.modificarPrioridad(Number(incidenciaId), datos.prioridad);
        }

        @Get('articulos/:articuloId/incidencia')
        listarPorArticulo(@Param('articuloId') articuloId:number){
            return this.service.listarPorArticulo(articuloId);
        }
        
        @Delete('incidencias/:incidenciaId')
        @HttpCode(204)
        eliminar(@Param('incidenciaId') incidenciaId:number){
            return this.service.eliminarIncidencia(Number(incidenciaId));
        }


        
}
