import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest'; 
import { AppModule } from './../src/app.module';
import { describe, beforeAll, afterAll, it, expect } from '@jest/globals'; 

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  
  
  const testEmail = `tester_${Date.now()}@mail.com`;
  const testPassword = 'password123';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    
    app.useGlobalPipes(new ValidationPipe()); 
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Authentication Flow', () => {
    it('/auth/register (POST) - should register a new user', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          username: 'E2E Tester',
          email: testEmail,
          password: testPassword,
        })
        .expect(201) 
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.email).toEqual(testEmail);
          expect(res.body).not.toHaveProperty('password'); 
        });
    });

    it('/auth/login (POST) - should login and return JWT token', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: testEmail,
          password: testPassword,
        })
        .expect(201) 
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
        });
    });

    it('GET /users/me - should FAIL (401) without token', () => {
  return request(app.getHttpServer())
    .get('/users/me')
    .expect(401); 
});

it('GET /users/me - should FAIL (401) with invalid/fake token', () => {
  return request(app.getHttpServer())
    .get('/users/me')
    .set('Authorization', 'Bearer ini_token_palsu_123')
    .expect(401);
});

it('GET /users/me - should SUCCESS (200) with valid token', async () => {
  const loginRes = await request(app.getHttpServer())
    .post('/auth/login')
    .send({ email: testEmail, password: testPassword });

  const token = loginRes.body.access_token;

  return request(app.getHttpServer())
    .get('/users/me')
    .set('Authorization', `Bearer ${token}`)
    .expect(200)
    .expect((res) => {
      expect(res.body).toHaveProperty('id');
      expect(res.body.email).toEqual(testEmail);
    });

  });       

  });       

});         
