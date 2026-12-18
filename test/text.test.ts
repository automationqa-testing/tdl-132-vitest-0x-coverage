import { describe, expect, it } from 'vitest';
import { slugify, truncate } from '../src/text';

describe('text', () => {
  it('slugifies', () => {
    expect(slugify('  Hello World!  ')).toBe('hello-world');
  });

  it('truncates long text', () => {
    expect(truncate('short', 10)).toBe('short');
    expect(truncate('a long sentence here', 10)).toBe('a long ...');
  });
});
