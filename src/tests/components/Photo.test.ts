import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/Photo.astro', 'utf-8');

describe('Photo.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('renders image when story has image', () => {
    expect(astro).toContain('img');
    expect(astro).toContain('story.image');
  });

  it('renders nothing when no image', () => {
    expect(astro).toContain('story.image &&');
  });

  it('has photo note overlay', () => {
    expect(astro).toContain('photo-note');
    expect(astro).toContain('ILLUSTRATIVE IMAGE');
  });

  it('has aria-label on image link', () => {
    expect(astro).toContain('aria-label');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
