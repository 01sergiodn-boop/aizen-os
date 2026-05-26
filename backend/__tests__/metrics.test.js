import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import API from '../services/api';

describe('Metrics API', () => {
  it('should fetch metrics successfully', async () => {
    const response = await API.get('/api/metrics');
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('fcr');
    expect(response.data).toHaveProperty('tma');
  });

  it('should have valid metric values', async () => {
    const response = await API.get('/api/metrics');
    expect(response.data.fcr).toBeGreaterThan(0);
    expect(response.data.tma).toBeGreaterThan(0);
  });
});
