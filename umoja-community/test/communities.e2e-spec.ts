import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('CommunitiesController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/communities returns all communities', () => {
    return request(app.getHttpServer())
      .get('/api/communities')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThanOrEqual(2);
      });
  });

  it('GET /api/communities?search=hub filters by name', () => {
    return request(app.getHttpServer())
      .get('/api/communities?search=hub')
      .expect(200)
      .expect((res) => {
        expect(res.body.length).toBe(1);
        expect(res.body[0].name).toBe('Dadaab Tech Hub');
      });
  });

  it('GET /api/communities/1 returns a single community', () => {
    return request(app.getHttpServer())
      .get('/api/communities/1')
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toBe('1');
      });
  });

  it('GET /api/communities/999 returns 404', () => {
    return request(app.getHttpServer())
      .get('/api/communities/999')
      .expect(404);
  });

  it('POST /api/communities creates and returns a new community', () => {
    return request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Garissa Builders',
        description: 'Local tech and business builders',
        type: 'public',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.name).toBe('Garissa Builders');
        expect(res.body.createdAt).toBeDefined();
      });
  });
});