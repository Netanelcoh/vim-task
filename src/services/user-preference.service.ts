import { Injectable } from '@nestjs/common';
import { UserPreferenceDao } from '../dal/user-preference.dao';
import {
  CreateEmailUserPreferenceDto,
  CreateSmsUserPreferenceDto,
  CreateUserPreferenceDto,
  EmailUserPreferenceResponseDto,
  SmsUserPreferenceResponseDto,
  UserPreferenceResponseDto,
} from '../dto/user-preference.dto';
import { UserPreferenceAlreadyExistsError } from '../errors/app.error';
import {
  createEmailUserPreference,
  createSmsUserPreference,
  EmailUserPreference,
  SmsUserPreference,
  UserPreference,
  UserPreferenceType,
} from '../models/user-preference.model';

@Injectable()
export class UserPreferenceService {
  constructor(private readonly dao: UserPreferenceDao) {}

  async create(dto: CreateUserPreferenceDto): Promise<UserPreferenceResponseDto> {
    if (await this.dao.exists(dto.userId, dto.type)) {
      throw new UserPreferenceAlreadyExistsError(dto.userId, dto.type);
    }

    const userPreference = this.toModel(dto);
    await this.dao.save(userPreference);
    return this.toResponse(userPreference);
  }

  async list(userId: string): Promise<UserPreferenceResponseDto[]> {
    const userPreferences = await this.dao.listByUserId(userId);
    return userPreferences.map((p) => this.toResponse(p));
  }

  private toModel(dto: CreateUserPreferenceDto): UserPreference {
    if (dto.type === UserPreferenceType.EMAIL) {
      const emailDto = dto as CreateEmailUserPreferenceDto;
      return createEmailUserPreference(emailDto.userId, emailDto.emailAddress, emailDto.status);
    }
    const smsDto = dto as CreateSmsUserPreferenceDto;
    return createSmsUserPreference(smsDto.userId, smsDto.telephoneNumber, smsDto.status);
  }

  private toResponse(userPreference: UserPreference): UserPreferenceResponseDto {
    if (userPreference.type === UserPreferenceType.EMAIL) {
      const emailPref = userPreference as EmailUserPreference;
      return {
        id: emailPref.id,
        userId: emailPref.userId,
        type: UserPreferenceType.EMAIL,
        status: emailPref.status,
        emailAddress: emailPref.emailAddress,
      } as EmailUserPreferenceResponseDto;
    }
    const smsPref = userPreference as SmsUserPreference;
    return {
      id: smsPref.id,
      userId: smsPref.userId,
      type: UserPreferenceType.SMS,
      status: smsPref.status,
      telephoneNumber: smsPref.telephoneNumber,
    } as SmsUserPreferenceResponseDto;
  }
}

