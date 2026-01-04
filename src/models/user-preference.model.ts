import { randomUUID } from 'crypto';

export enum UserPreferenceStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export enum UserPreferenceType {
  EMAIL = 'email',
  SMS = 'sms',
}

export interface UserPreferenceBase {
  id: string;
  userId: string;
  status: UserPreferenceStatus;
  type: UserPreferenceType;
}

export interface EmailUserPreference extends UserPreferenceBase {
  type: UserPreferenceType.EMAIL;
  emailAddress: string;
}

export interface SmsUserPreference extends UserPreferenceBase {
  type: UserPreferenceType.SMS;
  telephoneNumber: string;
}

export type UserPreference = EmailUserPreference | SmsUserPreference;

export function createEmailUserPreference(
  userId: string,
  emailAddress: string,
  status: UserPreferenceStatus = UserPreferenceStatus.ACTIVE,
): EmailUserPreference {
  return {
    id: randomUUID(),
    userId,
    status,
    type: UserPreferenceType.EMAIL,
    emailAddress,
  };
}

export function createSmsUserPreference(
  userId: string,
  telephoneNumber: string,
  status: UserPreferenceStatus = UserPreferenceStatus.ACTIVE,
): SmsUserPreference {
  return {
    id: randomUUID(),
    userId,
    status,
    type: UserPreferenceType.SMS,
    telephoneNumber,
  };
}

