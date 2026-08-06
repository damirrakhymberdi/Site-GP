import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@gpservice.kz' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'change-admin-password' })
  @IsString()
  @MinLength(6)
  password: string;
}
