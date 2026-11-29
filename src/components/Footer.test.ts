import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/Footer.astro', 'utf-8');

describe('Footer.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('has publication name', () => {
    expect(astro).toContain('THE LOUISIAN');
  });

  it('has explore links', () => {
    expect(astro).toContain('Explore');
    expect(astro).toContain('Current issue');
    expect(astro).toContain('Editorial board');
    expect(astro).toContain('About');
    expect(astro).toContain('Contact');
  });

  it('has section links', () => {
    expect(astro).toContain('Sections');
    expect(astro).toContain('News');
    expect(astro).toContain('Feature');
    expect(astro).toContain('Sports');
    expect(astro).toContain('Sci-Tech');
  });

  it('has copyright text', () => {
    expect(astro).toContain('©');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
