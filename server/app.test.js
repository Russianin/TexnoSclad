import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from './app.js';

describe('API', () => {
  it('healthcheck возвращает 200', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('список оборудования возвращает массив', async () => {
    const res = await request(app).get('/api/equipment');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('создание без токена возвращает 401', async () => {
    const res = await request(app)
      .post('/api/equipment')
      .send({ name: 'Test', inv_num: 'TEST-001' });
    expect(res.status).toBe(401);
  });
});