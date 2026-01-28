import { IsNotEmpty, IsDateString } from 'class-validator';

export class CreateRefreshTokenDto {
  @IsNotEmpty()
  tokenHash: string;

  @IsNotEmpty()
  userId: string;

  @IsDateString()
  expiresAt: string;
}
