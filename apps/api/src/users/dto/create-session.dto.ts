import { IsNotEmpty, IsDateString } from 'class-validator';

export class CreateSessionDto {
  @IsNotEmpty()
  sessionToken: string;

  @IsNotEmpty()
  userId: string;

  @IsDateString()
  expires: string;
}
