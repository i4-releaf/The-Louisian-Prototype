import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/about.astro', 'utf-8');

describe('About page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has mission statement', () => {
    expect(astro).toContain('mission');
    expect(astro).toContain('student publication');
  });

  it('has About heading', () => {
    expect(astro).toContain('About');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
