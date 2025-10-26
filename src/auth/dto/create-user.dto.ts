import { IsEmail, IsString, IsEnum, IsOptional, IsUUID, MinLength, IsBoolean, IsDateString, IsPhoneNumber } from 'class-validator';
import { InputType, Field } from '@nestjs/graphql';
import { Role } from '../enums/role.enum';
import { Gender } from '../enums/gender.enum';

@InputType()
export class CreateUserDto {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @MinLength(8)
  password: string;

  @Field(() => Role)
  @IsEnum(Role)
  role: Role;

  @Field()
  @IsUUID()
  tenantId: string;

  @Field()
  @IsUUID()
  schoolId: string;

  // User Profile fields
  @Field()
  @IsString()
  firstName: string;

  @Field()
  @IsString()
  lastName: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  middleName?: string;

  @Field(() => Gender, { nullable: true })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  dateOfBirth?: Date;

  @Field({ nullable: true })
  @IsOptional()
  @IsPhoneNumber()
  phoneNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  address?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  city?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  state?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  country?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  zipCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  emergencyContact?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  emergencyPhone?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  profilePicture?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  bio?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  nationality?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  religion?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  bloodGroup?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  medicalInfo?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;
}
