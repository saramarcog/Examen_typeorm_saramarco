import { Module } from '@nestjs/common';
import { IncidenciaService } from './incidencia.service';
import { IncidenciaController } from './incidencia.controller';

@Module({
  providers: [IncidenciaService],
  controllers: [IncidenciaController]
})
export class IncidenciaModule {}
