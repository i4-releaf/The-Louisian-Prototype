import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/issue.astro', 'utf-8');

describe('Issue page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has issue cover', () => {
    expect(astro).toContain('cover');
  });

  it('has current issue heading', () => {
    expect(astro).toContain('Current issue');
  });

  it('has placeholder cover note', () => {
    expect(astro).toContain('PLACEHOLDER');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
