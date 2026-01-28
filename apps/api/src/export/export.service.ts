import { Injectable } from '@nestjs/common';
import { LambdaClientService, ExportFormat } from './lambda-client.service';
import { TailwindCompilerService } from '../../util/tailwind-compile';

export interface ExportOptions {
  html: string;
  tailwindConfig: any;
  width?: number;
  height?: number;
  scale?: number;
  format: ExportFormat;
}

@Injectable()
export class ExportService {
  constructor(
    private readonly lambdaClient: LambdaClientService,
    private readonly tailwindCompiler: TailwindCompilerService,
  ) {}

  private async prepareHtml(
    html: string,
    tailwindConfig: string,
  ): Promise<string> {
    try {
      return await this.tailwindCompiler.processHTML(html, tailwindConfig);
    } catch (error) {
      console.error(
        'Error processing HTML with Tailwind, falling back to original HTML',
        error,
      );
      return html;
    }
  }

  async exportToPdf(
    options: Omit<ExportOptions, 'format'>,
  ): Promise<{ url: string }> {
    try {
      const processedHtml = await this.prepareHtml(
        options.html,
        options.tailwindConfig,
      );

      const url = await this.lambdaClient.renderToFile({
        ...options,
        html: processedHtml,
        format: 'pdf',
      });
      return { url };
    } catch (error) {
      throw new Error(`PDF export failed: ${error.message}`);
    }
  }

  async exportToImage(
    options: Omit<ExportOptions, 'format'> & { format: 'png' | 'jpg' | 'jpeg' },
  ): Promise<{ url: string }> {
    try {
      const processedHtml = await this.prepareHtml(
        options.html,
        options.tailwindConfig,
      );

      const url = await this.lambdaClient.renderToFile({
        ...options,
        html: processedHtml,
        format: options.format,
      });

      return { url };
    } catch (error) {
      throw new Error(`Image export failed: ${error.message}`);
    }
  }
}
