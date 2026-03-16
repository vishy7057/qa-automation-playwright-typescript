import { test, expect } from '@playwright/test';
import { createPetPayload } from '../utils/petFactory';

const BASE = 'https://petstore.swagger.io/v2';

test.describe('DELETE /pet — delete a pet', () => {
  test('TC-API-14 — DELETE /pet/{id} returns 200', async ({ request }) => {
    const pet = createPetPayload();
    await request.post(`${BASE}/pet`, { data: pet });

    const response = await request.delete(`${BASE}/pet/${pet.id}`, {
      headers: { api_key: 'special-key' },
    });
    expect(response.status()).toBe(200);
  });

  test('TC-API-15 — GET after DELETE returns 404', async ({ request }) => {
    const pet = createPetPayload();
    await request.post(`${BASE}/pet`, { data: pet });
    await request.delete(`${BASE}/pet/${pet.id}`, {
      headers: { api_key: 'special-key' },
    });

    const getResponse = await request.get(`${BASE}/pet/${pet.id}`);
    expect(getResponse.status()).toBe(404);
  });

  test('TC-API-16 — DELETE non-existent pet returns 404', async ({ request }) => {
    const response = await request.delete(`${BASE}/pet/999999999999`, {
      headers: { api_key: 'special-key' },
    });
    expect(response.status()).toBe(404);
  });
});
