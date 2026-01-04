import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { UserPreferenceStatus, UserPreferenceType } from '../models/user-preference.model';

export class CreateEmailUserPreferenceDto {
  @ApiProperty({ enum: UserPreferenceType, default: UserPreferenceType.EMAIL })
  @IsEnum(UserPreferenceType)
  type: UserPreferenceType.EMAIL = UserPreferenceType.EMAIL;

  @ApiProperty({ description: 'User ID to associate the preference with', format: 'uuid' })
  @IsUUID()
  userId!: string;

  @ApiProperty({ description: 'Email address for notifications', format: 'email' })
  @IsEmail()
  emailAddress!: string;

  @ApiProperty({ enum: UserPreferenceStatus, default: UserPreferenceStatus.ACTIVE })
  @IsEnum(UserPreferenceStatus)
  status: UserPreferenceStatus = UserPreferenceStatus.ACTIVE;
}

export class CreateSmsUserPreferenceDto {
  @ApiProperty({ enum: UserPreferenceType, default: UserPreferenceType.SMS })
  @IsEnum(UserPreferenceType)
  type: UserPreferenceType.SMS = UserPreferenceType.SMS;

  @ApiProperty({ description: 'User ID to associate the preference with', format: 'uuid' })
  @IsUUID()
  userId!: string;

  @ApiProperty({ description: 'Phone number for SMS notifications' })
  @IsString()
  @IsNotEmpty()
  telephoneNumber!: string;

  @ApiProperty({ enum: UserPreferenceStatus, default: UserPreferenceStatus.ACTIVE })
  @IsEnum(UserPreferenceStatus)
  status: UserPreferenceStatus = UserPreferenceStatus.ACTIVE;
}

export class EmailUserPreferenceResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty({ enum: UserPreferenceType, default: UserPreferenceType.EMAIL })
  type: UserPreferenceType.EMAIL = UserPreferenceType.EMAIL;

  @ApiProperty({ enum: UserPreferenceStatus })
  status!: UserPreferenceStatus;

  @ApiProperty({ format: 'email' })
  emailAddress!: string;
}

export class SmsUserPreferenceResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty({ enum: UserPreferenceType, default: UserPreferenceType.SMS })
  type: UserPreferenceType.SMS = UserPreferenceType.SMS;

  @ApiProperty({ enum: UserPreferenceStatus })
  status!: UserPreferenceStatus;

  @ApiProperty()
  telephoneNumber!: string;
}

export type CreateUserPreferenceDto = CreateEmailUserPreferenceDto | CreateSmsUserPreferenceDto;
export type UserPreferenceResponseDto = EmailUserPreferenceResponseDto | SmsUserPreferenceResponseDto;

export class ErrorResponseDto {
  @ApiProperty()
  error!: string;

  @ApiProperty({ required: false })
  detail?: string | Record<string, any>[];
}

