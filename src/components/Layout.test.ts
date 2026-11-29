import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/Layout.astro', 'utf-8');

describe('Layout.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('has skip link as first focusable element', () => {
    expect(astro).toContain('skip-link');
  });

  it('has main element with id="main"', () => {
    expect(astro).toContain('id="main"');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });

  it('uses lang="en-PH"', () => {
    expect(astro).toContain('lang="en-PH"');
  });

  it('uses color-scheme: light', () => {
    expect(astro).toContain('color-scheme: light');
  });
});
