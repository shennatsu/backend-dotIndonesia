import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { describe, beforeAll, afterAll, it, expect } from '@jest/globals';

describe('TasksController (e2e)', () => {
  let app: INestApplication;
  let accessToken: string;
  let taskId: number; // Buat nyimpen ID task yang baru dibikin

  const testEmail = `task_tester_${Date.now()}@mail.com`;
  const testPassword = 'password123';

  // Sebelum ngetes Task, kita harus punya User dan Token dulu
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ username: 'Task Tester', email: testEmail, password: testPassword });

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: testEmail, password: testPassword });

    accessToken = loginRes.body.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Task CRUD Operations', () => {
    it('/tasks (POST) - should create a new task', async () => {
      const res = await request(app.getHttpServer())
        .post('/tasks')
        .set('Authorization', `Bearer ${accessToken}`) 
        .send({
          title: 'Belajar E2E Testing',
          description: 'Selesaiin technical test DOT Indonesia',
        })
        .expect(201); 

      expect(res.body).toHaveProperty('id');
      expect(res.body.title).toEqual('Belajar E2E Testing');
      
      taskId = res.body.id; 
    });

    it('/tasks (GET) - should return user tasks', async () => {
      const res = await request(app.getHttpServer())
        .get('/tasks')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBeGreaterThan(0);
      expect(res.body[0].id).toEqual(taskId);
    });

    it('/tasks/:id (PATCH) - should update the task', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/tasks/${taskId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          status: 'DONE', 
        })
        .expect(200);

      expect(res.body.status).toEqual('DONE');
    });

    it('/tasks/:id (DELETE) - should delete the task', async () => {
      await request(app.getHttpServer())
        .delete(`/tasks/${taskId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);
    });
  });
});