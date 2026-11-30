import { Module } from '@nestjs/common';
import { ArticuloService } from './articulo.service';
import { ArticuloController } from './articulo.controller';
@Module({
  providers: [ArticuloService],
  controllers: [ArticuloController]
})
export class ArticuloModule {}
