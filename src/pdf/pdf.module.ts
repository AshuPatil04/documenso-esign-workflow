import { Module } from '@nestjs/common';
import { PdfController } from './pdf.controller';
import { PdfService } from './pdf.service';
import { DocumensoModule } from '../documenso/documenso.module';

@Module({
  imports: [DocumensoModule],
  controllers: [PdfController],
  providers: [PdfService],
})
export class PdfModule {}
