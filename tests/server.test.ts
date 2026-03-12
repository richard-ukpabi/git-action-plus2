import request from 'supertest';
import app from '../my-app/src/server';

describe('GET /', () => {
  it('returns a message', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Hello from TypeScript API!');
  });
});
