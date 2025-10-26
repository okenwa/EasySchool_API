import { IsEmail, IsUUID } from 'class-validator';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class ResetPasswordDto {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsUUID()
  tenantId: string;

  @Field()
  @IsUUID()
  schoolId: string;
}
