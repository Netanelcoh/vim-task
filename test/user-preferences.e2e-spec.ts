import { HttpStatus, INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { randomUUID } from 'crypto';
import { AppModule } from '../src/app.module';
import { UserPreferenceDao } from '../src/dal/user-preference.dao';
import { UserPreferenceStatus, UserPreferenceType } from '../src/models/user-preference.model';

describe('User Preferences (e2e)', () => {
  let app: INestApplication;
  let dao: UserPreferenceDao;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

    dao = moduleFixture.get<UserPreferenceDao>(UserPreferenceDao);

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('POST /user-preferences', () => {
    it('should create email preference successfully', async () => {
      const userId = randomUUID();

      const response = await request(app.getHttpServer())
        .post('/user-preferences')
        .send({
          type: 'email',
          userId,
          emailAddress: 'user@example.com',
          status: 'active',
        })
        .expect(HttpStatus.CREATED);

      expect(response.body).toMatchObject({
        type: 'email',
        userId,
        emailAddress: 'user@example.com',
        status: 'active',
      });
      expect(response.body.id).toBeDefined();
    });

    it('should create sms preference successfully', async () => {
      const userId = randomUUID();

      const response = await request(app.getHttpServer())
        .post('/user-preferences')
        .send({
          type: 'sms',
          userId,
          telephoneNumber: '+1234567890',
          status: 'active',
        })
        .expect(HttpStatus.CREATED);

      expect(response.body).toMatchObject({
        type: 'sms',
        userId,
        telephoneNumber: '+1234567890',
        status: 'active',
      });
      expect(response.body.id).toBeDefined();
    });

    it('should fail when creating duplicate preference', async () => {
      const userId = randomUUID();
      const payload = {
        type: 'sms',
        userId,
        telephoneNumber: '+1234567890',
        status: 'active',
      };

      await request(app.getHttpServer()).post('/user-preferences').send(payload).expect(HttpStatus.CREATED);

      const response = await request(app.getHttpServer())
        .post('/user-preferences')
        .send(payload)
        .expect(HttpStatus.CONFLICT);

      expect(response.body).toMatchObject({
        error: 'USER_PREFERENCE_ALREADY_EXISTS',
      });
    });

    it('should fail with invalid email', async () => {
      const userId = randomUUID();

      const response = await request(app.getHttpServer())
        .post('/user-preferences')
        .send({
          type: 'email',
          userId,
          emailAddress: 'invalid-email',
          status: 'active',
        })
        .expect(HttpStatus.BAD_REQUEST);

      expect(response.body.error).toBe('VALIDATION_ERROR');
    });
  });

  describe('GET /user-preferences', () => {
    it('should list preferences for user', async () => {
      const userId = randomUUID();

      await dao.save({
        id: randomUUID(),
        userId,
        type: UserPreferenceType.EMAIL,
        emailAddress: 'user@example.com',
        status: UserPreferenceStatus.ACTIVE,
      });

      await dao.save({
        id: randomUUID(),
        userId,
        type: UserPreferenceType.SMS,
        telephoneNumber: '+1234567890',
        status: UserPreferenceStatus.INACTIVE,
      });

      const response = await request(app.getHttpServer())
        .get(`/user-preferences?userId=${userId}`)
        .expect(HttpStatus.OK);

      expect(response.body).toHaveLength(2);
      const types = response.body.map((item: any) => item.type);
      expect(types).toContain('email');
      expect(types).toContain('sms');
    });

    it('should return empty list for nonexistent user', async () => {
      const userId = randomUUID();

      const response = await request(app.getHttpServer())
        .get(`/user-preferences?userId=${userId}`)
        .expect(HttpStatus.OK);

      expect(response.body).toEqual([]);
    });
  });
});

