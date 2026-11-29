import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/editorial-board.astro', 'utf-8');

describe('Editorial Board page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has navy brand moment', () => {
    expect(astro).toContain('bg-navy');
    expect(astro).toContain('navy');
  });

  it('has gold double frame', () => {
    expect(astro).toContain('gold');
    expect(astro).toContain('frame');
  });

  it('has halftone reference', () => {
    expect(astro).toContain('halftone');
  });

  it('has official list pending note', () => {
    expect(astro).toContain('pending');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
