import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { UserPreferencesController } from './controllers/user-preferences.controller';
import { UserPreferenceDao } from './dal/user-preference.dao';
import { AllExceptionsFilter } from './filters/all-exceptions.filter';
import { AppErrorFilter } from './filters/app-error.filter';
import { UserPreferenceService } from './services/user-preference.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [UserPreferencesController],
  providers: [
    UserPreferenceService,
    UserPreferenceDao,
    {
      provide: APP_FILTER,
      useClass: AppErrorFilter,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}

