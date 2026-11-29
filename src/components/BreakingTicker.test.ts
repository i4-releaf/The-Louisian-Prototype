import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/BreakingTicker.astro', 'utf-8');

describe('BreakingTicker.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('has ticker container', () => {
    expect(astro).toContain('breaking-ticker');
  });

  it('has marquee wrapper', () => {
    expect(astro).toContain('ticker-marquee');
  });

  it('has breaking news label', () => {
    expect(astro).toContain('BREAKING');
    expect(astro).toContain('NEWS');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
