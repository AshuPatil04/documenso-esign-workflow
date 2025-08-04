import { Module } from '@nestjs/common';
import { DocumensoService } from './documenso.service';

@Module({
  providers: [DocumensoService],
  exports: [DocumensoService],
})
export class DocumensoModule {}
