import { Controller, Post, Body, Res } from '@nestjs/common';
import express from 'express';
import axios from 'axios';
import { ExportService } from './export/export.service';
import { ExportPdfDto, ExportImageDto } from './common/dto/export.dto';

@Controller('export')
export class AppController {
  constructor(private readonly exportService: ExportService) {}

  @Post('pdf')
  async exportToPdf(
    @Body() data: ExportPdfDto,
    @Res() res: express.Response,
  ): Promise<void> {
    const sanitizedData = data.sanitizeHtml();
    const result = await this.exportService.exportToPdf(sanitizedData);

    const response = await axios.get(result.url, { responseType: 'stream' });

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="export.pdf"',
      'Content-Length': response.headers['content-length'],
    });

    response.data.pipe(res);
  }

  @Post('image')
  async exportToImage(
    @Body() data: ExportImageDto,
    @Res() res: express.Response,
  ): Promise<void> {
    const sanitizedData = data.sanitizeHtml();
    const result = await this.exportService.exportToImage(sanitizedData);
    const contentType = `image/${data.format || 'jpeg'}`;

    const response = await axios.get(result.url, { responseType: 'stream' });

    res.set({
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="export.${data.format || 'jpg'}"`,
      'Content-Length': response.headers['content-length'],
    });

    response.data.pipe(res);
  }
}
