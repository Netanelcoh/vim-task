import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus, Logger } from '@nestjs/common';
import { Response } from 'express';
import { AppError, UserPreferenceAlreadyExistsError } from '../errors/app.error';
import { ErrorResponseDto } from '../dto/user-preference.dto';

interface ErrorConfig {
  statusCode: HttpStatus;
  errorCode: string;
  detailTemplate?: string;
}

const ERROR_MAPPINGS: Map<Function, ErrorConfig> = new Map([
  [
    UserPreferenceAlreadyExistsError,
    {
      statusCode: HttpStatus.CONFLICT,
      errorCode: 'USER_PREFERENCE_ALREADY_EXISTS',
      detailTemplate: 'User {userId} already has a preference of type {userPreferenceType}',
    },
  ],
]);

@Catch(AppError)
export class AppErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger(AppErrorFilter.name);

  catch(exception: AppError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const errorConfig = ERROR_MAPPINGS.get(exception.constructor);

    if (!errorConfig) {
      this.logger.error(`Unmapped AppError: ${exception.constructor.name}`, exception.stack);
      const errorResponse: ErrorResponseDto = {
        error: 'INTERNAL_SERVER_ERROR',
        detail: 'An unexpected error occurred',
      };
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json(errorResponse);
    }

    let detail = exception.message;
    if (errorConfig.detailTemplate && exception instanceof UserPreferenceAlreadyExistsError) {
      detail = errorConfig.detailTemplate
        .replace('{userId}', exception.userId)
        .replace('{userPreferenceType}', exception.userPreferenceType);
    }

    const errorResponse: ErrorResponseDto = {
      error: errorConfig.errorCode,
      detail,
    };

    response.status(errorConfig.statusCode).json(errorResponse);
  }
}

