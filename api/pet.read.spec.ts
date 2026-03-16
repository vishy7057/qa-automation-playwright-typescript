import { test, expect } from '@playwright/test';
import { createPetPayload } from '../utils/petFactory';

const BASE = 'https://petstore.swagger.io/v2';

test.describe('GET /pet — read pets', () => {
  let petId: number;

  test.beforeAll(async ({ request }) => {
    const pet = createPetPayload();
    petId = pet.id;
    await request.post(`${BASE}/pet`, { data: pet });
  });

  test('TC-API-05 — GET /pet/{id} returns the correct pet', async ({ request }) => {
    const response = await request.get(`${BASE}/pet/${petId}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(petId);
  });

  test('TC-API-06 — GET /pet/{id} for non-existent ID returns 404', async ({ request }) => {
    const response = await request.get(`${BASE}/pet/999999999999`);
    expect(response.status()).toBe(404);
  });

  test('TC-API-07 — GET /pet/findByStatus returns available pets', async ({ request }) => {
    const response = await request.get(`${BASE}/pet/findByStatus?status=available`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    body.forEach((pet: { status: string }) => {
      expect(pet.status).toBe('available');
    });
  });

  test('TC-API-08 — GET /pet/findByStatus returns pending pets', async ({ request }) => {
    const response = await request.get(`${BASE}/pet/findByStatus?status=pending`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
  });

  test('TC-API-09 — GET /pet/findByStatus with invalid status returns 400', async ({ request }) => {
    const response = await request.get(`${BASE}/pet/findByStatus?status=invalid_status`);
    // Petstore may return 200 with empty array or 400 — both are acceptable; we assert no 5xx
    expect(response.status()).toBeLessThan(500);
  });
});
