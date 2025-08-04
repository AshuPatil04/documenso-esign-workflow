import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { PdfService } from './pdf.service';
import { DocumensoService } from '../documenso/documenso.service';

@Controller('pdf')
export class PdfController {
  constructor(
    private readonly pdfService: PdfService,
    private readonly documensoService: DocumensoService,
  ) {}

  @Post('upload-sign')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const filename = `${Date.now()}${extname(file.originalname)}`;
          cb(null, filename);
        },
      }),
    }),
  )
  async uploadAndCreateDoc(@UploadedFile() file: Express.Multer.File) {

    const uploadResponse = this.pdfService.handlePdfUpload(file);

 
// const documensoResponse = await this.documensoService.sendDocument();

    return {
      message: 'PDF uploaded and Documenso document created',
      uploadResponse,
      // documensoResponse,
    };
  }
}
