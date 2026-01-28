import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreateAccountDto {
  @IsNotEmpty()
  userId: string;

  @IsNotEmpty()
  provider: string;

  @IsNotEmpty()
  providerAccountId: string;

  @IsNotEmpty()
  type: string;

  @IsOptional()
  access_token?: string;

  @IsOptional()
  refresh_token?: string;

  @IsOptional()
  id_token?: string;

  @IsOptional()
  expires_at?: number;

  @IsOptional()
  oauth_token?: string;

  @IsOptional()
  oauth_token_secret?: string;
}
