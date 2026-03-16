import { test, expect } from '@playwright/test';
import { createPetPayload } from '../utils/petFactory';

const BASE = 'https://petstore.swagger.io/v2';

test.describe('PUT /pet — update a pet', () => {
  let petId: number;

  test.beforeAll(async ({ request }) => {
    const pet = createPetPayload();
    petId = pet.id;
    await request.post(`${BASE}/pet`, { data: pet });
  });

  test('TC-API-10 — PUT /pet updates name and returns 200', async ({ request }) => {
    const updated = createPetPayload({ id: petId, name: 'UpdatedName', status: 'available' });
    const response = await request.put(`${BASE}/pet`, { data: updated });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.name).toBe('UpdatedName');
  });

  test('TC-API-11 — PUT /pet updates status to "sold"', async ({ request }) => {
    const updated = createPetPayload({ id: petId, status: 'sold' });
    const response = await request.put(`${BASE}/pet`, { data: updated });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('sold');
  });

  test('TC-API-12 — GET after PUT reflects updated fields', async ({ request }) => {
    const updated = createPetPayload({ id: petId, name: 'VerifyUpdate', status: 'pending' });
    await request.put(`${BASE}/pet`, { data: updated });

    const getResponse = await request.get(`${BASE}/pet/${petId}`);
    expect(getResponse.status()).toBe(200);
    const body = await getResponse.json();
    expect(body.name).toBe('VerifyUpdate');
    expect(body.status).toBe('pending');
  });

  test('TC-API-13 — POST /pet/{id} updates name via form data', async ({ request }) => {
    const response = await request.post(`${BASE}/pet/${petId}`, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: `name=FormUpdated&status=available`,
    });
    expect(response.status()).toBe(200);
  });
});
