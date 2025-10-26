import { IsEmail, IsString, IsUUID, MinLength } from 'class-validator';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsUUID()
  tenantId: string;

  @Field()
  @IsUUID()
  schoolId: string;
}
