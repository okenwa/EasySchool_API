import { IsString, MinLength } from 'class-validator';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class ChangePasswordDto {
  @Field()
  @IsString()
  @MinLength(8)
  currentPassword: string;

  @Field()
  @IsString()
  @MinLength(8)
  newPassword: string;
}
