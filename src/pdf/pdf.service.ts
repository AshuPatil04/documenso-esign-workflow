/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class PdfService {
  handlePdfUpload(file: Express.Multer.File) {
    return {
      filename: file.filename,
      path: `./uploads/${file.filename}`,
    };
  }
}
