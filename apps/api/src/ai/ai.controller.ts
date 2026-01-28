import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';
import { RequestAIDto } from './dto/request-ai.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('requestAI')
  async requestAI(@Body() dto: RequestAIDto) {
    return this.aiService.requestAI(dto);
  }
}
