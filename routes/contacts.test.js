const request = require('supertest');
const app = require('../app');

describe('POST /api/contacts', () => {
  test('valid input with phone returns 201 and contact object', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({ name: 'Alice', email: 'alice@example.com', phone: '555-1234' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      name: 'Alice',
      email: 'alice@example.com',
      phone: '555-1234',
    });
    expect(res.body.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );
  });

  test('valid input without phone returns 201 and no phone field', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({ name: 'Bob', email: 'bob@example.com' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Bob', email: 'bob@example.com' });
    expect(res.body).not.toHaveProperty('phone');
    expect(res.body.id).toBeDefined();
  });

  test('missing name returns 400 with field error', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({ email: 'bob@example.com' });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContainEqual({
      field: 'name',
      message: 'name is required',
    });
  });

  test('missing email returns 400 with field error', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({ name: 'Carol' });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContainEqual({
      field: 'email',
      message: 'email is required',
    });
  });

  test('invalid email returns 400 with field error', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({ name: 'Dave', email: 'not-an-email' });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContainEqual({
      field: 'email',
      message: 'email must be a valid email address',
    });
  });

  test('missing both name and email returns 400 with both errors', async () => {
    const res = await request(app).post('/api/contacts').send({});

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveLength(2);
  });
});
