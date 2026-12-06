const request = require('supertest');
const app = require('../app');

describe('GET /health', () => {
  test('returns 200 and status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Tasks API', () => {
  test('GET /api/tasks returns an array', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/tasks creates a task (integration)', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send({ title: 'Configure Nginx' });
    expect(created.statusCode).toBe(201);
    expect(created.body).toMatchObject({ title: 'Configure Nginx', done: false });

    const fetched = await request(app).get(`/api/tasks/${created.body.id}`);
    expect(fetched.statusCode).toBe(200);
    expect(fetched.body.title).toBe('Configure Nginx');
  });

  test('POST /api/tasks rejects invalid input with 400', async () => {
    const res = await request(app).post('/api/tasks').send({ title: '' });
    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toContain('title is required');
  });

  test('unknown route returns 404', async () => {
    const res = await request(app).get('/does-not-exist');
    expect(res.statusCode).toBe(404);
  });
});