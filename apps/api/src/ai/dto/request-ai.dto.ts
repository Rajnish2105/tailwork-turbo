import { IsObject, IsString } from 'class-validator';

export class RequestAIDto {
  @IsString()
  message: string;

  @IsObject()
  currentFiles: {
    html: string;
    tailwindConfig: string;
  };
}
