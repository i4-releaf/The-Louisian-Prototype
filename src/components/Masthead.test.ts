import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/Masthead.astro', 'utf-8');

describe('Masthead.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('has brand lockup with wordmark', () => {
    expect(astro).toContain('wordmark');
    expect(astro).toContain('LOUISIAN');
  });

  it('has crest placeholder slot', () => {
    expect(astro).toContain('crest');
  });

  it('has navigation links', () => {
    expect(astro).toContain('nav');
    expect(astro).toContain('News');
    expect(astro).toContain('Feature');
    expect(astro).toContain('Sports');
    expect(astro).toContain('Sci-Tech');
  });

  it('has issue link', () => {
    expect(astro).toContain('issue');
  });

  it('has search toggle', () => {
    expect(astro).toContain('search');
  });

  it('has mobile menu button', () => {
    expect(astro).toContain('menu');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
