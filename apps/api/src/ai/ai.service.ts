import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  async requestAI(dto: any) {
    const response = await fetch('http://localhost:8000/api/generate-diff', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        files: {
          html: dto.currentFiles.html,
          tailwindConfig: dto.currentFiles.tailwindConfig,
        },
        instruction: dto.message,
        language: 'html',
      }),
    });

    return response.json();
  }
}
