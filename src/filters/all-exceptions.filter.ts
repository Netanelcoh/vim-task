import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Response } from 'express';
import { ErrorResponseDto } from '../dto/user-preference.dto';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (status === HttpStatus.BAD_REQUEST && typeof exceptionResponse === 'object') {
        const errorResponse: ErrorResponseDto = {
          error: 'VALIDATION_ERROR',
          detail: (exceptionResponse as any).message || exceptionResponse,
        };
        return response.status(status).json(errorResponse);
      }

      return response.status(status).json(exceptionResponse);
    }

    this.logger.error('Unexpected error:', exception);

    const errorResponse: ErrorResponseDto = {
      error: 'INTERNAL_SERVER_ERROR',
      detail: 'An unexpected error occurred',
    };

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json(errorResponse);
  }
}

