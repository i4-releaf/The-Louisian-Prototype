import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/search.astro', 'utf-8');

describe('Search page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has search input', () => {
    expect(astro).toContain('input');
    expect(astro).toContain('search');
  });

  it('has results list', () => {
    expect(astro).toContain('results');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
