import { describe, it, expect } from 'vitest';
import { total } from '../src/cart';
describe('cart', () => {
  it('passes: adds prices', () => { expect(total([10, 20])).toBe(30); });
  // Fails on purpose: TDL-138 needs at least 1 failing test.
  it('FAILS ON PURPOSE: wrong expected value', () => { expect(total([100], 0.1)).toBe(95); });
});
