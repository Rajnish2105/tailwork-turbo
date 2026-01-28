import { Module } from '@nestjs/common';
import { ExportService } from './export.service';
import { LambdaClientService } from './lambda-client.service';
import { TailwindCompilerService } from '../../util/tailwind-compile';

@Module({
  imports: [],
  providers: [ExportService, LambdaClientService, TailwindCompilerService],
  exports: [ExportService],
})
export class ExportModule {}
