import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/index.astro', 'utf-8');

describe('Homepage', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has front-mast section', () => {
    expect(astro).toContain('front-mast');
  });

  it('has front-stage section', () => {
    expect(astro).toContain('front-stage');
  });

  it('has dispatch section', () => {
    expect(astro).toContain('dispatch');
  });

  it('has issue band', () => {
    expect(astro).toContain('IssueBand');
  });

  it('has section index', () => {
    expect(astro).toContain('section-index');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
