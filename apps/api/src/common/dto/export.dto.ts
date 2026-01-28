import {
  IsString,
  IsNumber,
  IsIn,
  IsOptional,
  Min,
  Max,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';
import sanitizeHtml from 'sanitize-html';

export class BaseExportDto {
  @IsString()
  html: string;

  @IsOptional()
  width?: number = 1920;

  @IsOptional()
  height?: number = 1080;

  @IsOptional()
  scale?: number = 1;

  @IsOptional()
  @IsString()
  tailwindConfig: string;

  sanitizeHtml(): this {
    this.html = sanitizeHtml(this.html, {
      // Setting 'false' allows ALL tags (div, p, h1, svg, path, etc.)
      allowedTags: false,

      // Setting 'false' allows ALL attributes (class, id, viewBox, d, etc.)
      allowedAttributes: false,

      // This is the most important part. We explicitly list dangerous tags
      // to remove, along with all their content.
      disallowedTagsMode: 'recursive',
      disallowedTags: [
        'script', // Blocks all <script> tags
        'iframe', // Blocks <iframe>
        'object', // Blocks <object>
        'embed', // Blocks <embed>
        'applet', // Blocks <applet>
      ],

      // Your existing scheme whitelist is good. It blocks 'javascript:' links.
      allowedSchemes: ['http', 'https', 'mailto', 'data'],
    });
    return this;
  }
}

export class ExportPdfDto extends BaseExportDto {
  // PDF specific options can be added here
  @IsOptional()
  @IsString()
  @IsIn(['A4', 'A3', 'Letter', 'Legal'])
  pageFormat?: string = 'A4';

  @IsOptional()
  @IsString()
  @IsIn(['portrait', 'landscape'])
  orientation?: 'portrait' | 'landscape' = 'portrait';
}

export class ExportImageDto extends BaseExportDto {
  @IsString()
  @IsIn(['png', 'jpg', 'jpeg'])
  format: 'png' | 'jpg' | 'jpeg' = 'png';

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  quality?: number = 90;
}
