/**
 * Factory for generating Pet test data.
 * Using a timestamp-based ID reduces collision risk on the shared Petstore API.
 */
export function createPetPayload(overrides: Partial<Pet> = {}): Pet {
  const id = Date.now();
  return {
    id,
    name: `TestPet_${id}`,
    status: 'available',
    photoUrls: ['https://example.com/photo.jpg'],
    category: { id: 1, name: 'Dogs' },
    tags: [{ id: 1, name: 'test-tag' }],
    ...overrides,
  };
}

export interface Pet {
  id: number;
  name: string;
  status: 'available' | 'pending' | 'sold';
  photoUrls: string[];
  category?: { id: number; name: string };
  tags?: { id: number; name: string }[];
}
