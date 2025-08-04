/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { PdfModule } from './pdf/pdf.module';
import { DocumensoModule } from './documenso/documenso.module';

@Module({
  imports: [PdfModule, DocumensoModule],
})
 
export class AppModule {}
