import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CreateEmailUserPreferenceDto,
  CreateSmsUserPreferenceDto,
  UserPreferenceResponseDto,
} from '../dto/user-preference.dto';
import { UserPreferenceService } from '../services/user-preference.service';
import { UserPreferenceType } from '../models/user-preference.model';
import { CREATE_USER_PREFERENCE_REQUEST_EXAMPLES } from './openapi-examples';

@ApiTags('user-preferences')
@Controller('user-preferences')
export class UserPreferencesController {
  constructor(private readonly userPreferenceService: UserPreferenceService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a user notification preference' })
  @ApiBody({
    schema: {
      oneOf: [
        { type: 'object', title: 'Email Preference' },
        { type: 'object', title: 'SMS Preference' },
      ],
    },
    examples: CREATE_USER_PREFERENCE_REQUEST_EXAMPLES,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
  })
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async createUserPreference(
    @Body() dto: CreateEmailUserPreferenceDto | CreateSmsUserPreferenceDto,
  ): Promise<UserPreferenceResponseDto> {
    if (dto.type === UserPreferenceType.EMAIL) {
      return this.userPreferenceService.create(dto as CreateEmailUserPreferenceDto);
    }
    return this.userPreferenceService.create(dto as CreateSmsUserPreferenceDto);
  }

  @Get()
  @ApiOperation({ summary: 'List notification preferences' })
  @ApiQuery({ name: 'userId', description: 'User ID to filter preferences by', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
  })
  async listUserPreferences(@Query('userId') userId: string): Promise<UserPreferenceResponseDto[]> {
    return this.userPreferenceService.list(userId);
  }
}

