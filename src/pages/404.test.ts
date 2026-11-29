import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/404.astro', 'utf-8');

describe('404 page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has 404 message', () => {
    expect(astro).toContain('404');
  });

  it('has return link to homepage', () => {
    expect(astro).toContain('Return to');
    expect(astro).toContain('/');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
