import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { config } from 'dotenv';

config();

@Injectable()
export class DocumensoService {
  private readonly baseUrl = process.env.DOCUMENSO_BASE_URL;
  private readonly apiKey = process.env.DOCUMENSO_API_KEY;

  async createDocument(payload: any) {
    const response = await axios.post(
      `${this.baseUrl}/documents`,
      payload,
      {
        headers: {
          Authorization: this.apiKey,
          'Content-Type': 'application/json',
        },
      },
    );

    return response.data;
  }
}
