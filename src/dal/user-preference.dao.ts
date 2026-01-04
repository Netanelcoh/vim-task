import { Injectable } from '@nestjs/common';
import { UserPreference, UserPreferenceType } from '../models/user-preference.model';

@Injectable()
export class UserPreferenceDao {
  private readonly userPreferences: Map<string, UserPreference> = new Map();

  async save(userPreference: UserPreference): Promise<void> {
    const key = this.makeKey(userPreference.userId, userPreference.type);
    this.userPreferences.set(key, userPreference);
  }

  async listByUserId(userId: string): Promise<UserPreference[]> {
    const preferences: UserPreference[] = [];
    for (const [key, preference] of this.userPreferences.entries()) {
      if (key.startsWith(`${userId}:`)) {
        preferences.push(preference);
      }
    }
    return preferences;
  }

  async exists(userId: string, type: UserPreferenceType): Promise<boolean> {
    const key = this.makeKey(userId, type);
    return this.userPreferences.has(key);
  }

  private makeKey(userId: string, type: UserPreferenceType): string {
    return `${userId}:${type}`;
  }
}

