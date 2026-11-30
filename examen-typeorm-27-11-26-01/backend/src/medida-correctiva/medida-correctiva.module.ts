import { Module } from '@nestjs/common';
import { MedidaCorrectivaService } from './medida-correctiva.service';
import { MedidaCorrectivaController } from './medida-correctiva.controller';

@Module({
  providers: [MedidaCorrectivaService],
  controllers: [MedidaCorrectivaController]
})
export class MedidaCorrectivaModule {}
