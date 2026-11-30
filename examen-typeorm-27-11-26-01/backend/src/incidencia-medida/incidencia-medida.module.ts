import { Module } from '@nestjs/common';
import { IncidenciaMedidaService } from './incidencia-medida.service';
import { IncidenciaMedidaController } from './incidencia-medida.controller';

@Module({
  providers: [IncidenciaMedidaService],
  controllers: [IncidenciaMedidaController]
})
export class IncidenciaMedidaModule {}
