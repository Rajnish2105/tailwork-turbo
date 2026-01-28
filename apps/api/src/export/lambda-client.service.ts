import { Injectable } from '@nestjs/common';
import axios from 'axios';

export type ExportFormat = 'png' | 'jpg' | 'jpeg' | 'pdf';

export interface LambdaRenderOptions {
  html: string;
  format: ExportFormat;
  width?: number;
  height?: number;
  scale?: number;
}

@Injectable()
export class LambdaClientService {
  private readonly LAMBDA_ENDPOINT =
    'https://w8aa1jdewb.execute-api.ap-south-1.amazonaws.com/default/webpage-renderer';

  async renderToFile(options: LambdaRenderOptions): Promise<string> {
    try {
      const response = await axios.post(this.LAMBDA_ENDPOINT, options);
      const responseData =
        typeof response.data === 'string'
          ? JSON.parse(response.data)
          : response.data;

      const url =
        responseData.url ||
        (responseData.body ? JSON.parse(responseData.body).url : null);

      if (!url) {
        throw new Error('No URL returned from Lambda function');
      }

      return url;
    } catch (error) {
      console.error('Lambda render error:', error);
      throw new Error(`Failed to render ${options.format}: ${error.message}`);
    }
  }
}
