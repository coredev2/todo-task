import request from 'supertest';
import app from '../app';
import './setup';

describe('Auth routes', () => {
  it('registers a new user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'test@test.com',
      password: '123456',
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it('rejects duplicate email registration', async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'dup@test.com',
      password: '123456',
    });
    const res = await request(app).post('/api/auth/register').send({
      name: 'Another User',
      email: 'dup@test.com',
      password: '123456',
    });
    expect(res.status).toBe(409);
  });

  it('logs in with correct credentials', async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'login@test.com',
      password: '123456',
    });
    const res = await request(app).post('/api/auth/login').send({
      email: 'login@test.com',
      password: '123456',
    });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('rejects login with wrong password', async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'wrongpw@test.com',
      password: '123456',
    });
    const res = await request(app).post('/api/auth/login').send({
      email: 'wrongpw@test.com',
      password: 'wrongpassword',
    });
    expect(res.status).toBe(401);
  });
});