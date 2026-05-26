import { describe, it, expect } from '@jest/globals';
import { MetaReasoning } from '../meta-reasoning/MetaReasoning';

describe('MetaReasoning', () => {
  const mr = new MetaReasoning();

  it('should validate safe prompts', async () => {
    const result = await mr.validateRequest('Gerar um botão React');
    expect(result).toBe(true);
  });

  it('should reject dangerous prompts', async () => {
    const result = await mr.validateRequest('delete from users');
    expect(result).toBe(false);
  });

  it('should reject short prompts', async () => {
    const result = await mr.validateRequest('ok');
    expect(result).toBe(false);
  });
});
