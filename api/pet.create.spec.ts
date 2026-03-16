import { test, expect } from '@playwright/test';
import { createPetPayload } from '../utils/petFactory';

const BASE = 'https://petstore.swagger.io/v2';

test.describe('POST /pet — create a pet', () => {
  test('TC-API-01 — creates a pet with valid payload and returns 200', async ({ request }) => {
    const pet = createPetPayload();
    const response = await request.post(`${BASE}/pet`, { data: pet });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(pet.id);
    expect(body.name).toBe(pet.name);
    expect(body.status).toBe('available');
  });

  test('TC-API-02 — created pet has correct category and tags', async ({ request }) => {
    const pet = createPetPayload({ category: { id: 2, name: 'Cats' }, tags: [{ id: 5, name: 'fluffy' }] });
    const response = await request.post(`${BASE}/pet`, { data: pet });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.category.name).toBe('Cats');
    expect(body.tags[0].name).toBe('fluffy');
  });

  test('TC-API-03 — creates a pet with status "pending"', async ({ request }) => {
    const pet = createPetPayload({ status: 'pending' });
    const response = await request.post(`${BASE}/pet`, { data: pet });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('pending');
  });

  test('TC-API-04 — creates a pet with status "sold"', async ({ request }) => {
    const pet = createPetPayload({ status: 'sold' });
    const response = await request.post(`${BASE}/pet`, { data: pet });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('sold');
  });
});
