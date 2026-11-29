import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/StoryCard.astro', 'utf-8');

describe('StoryCard.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('renders story title as link', () => {
    expect(astro).toContain('title');
    expect(astro).toContain('<a');
  });

  it('renders section eyebrow', () => {
    expect(astro).toContain('eyebrow');
  });

  it('renders dek text', () => {
    expect(astro).toContain('dek');
  });

  it('renders date/status', () => {
    expect(astro).toContain('story-status');
  });

  it('has optional photo support', () => {
    expect(astro).toContain('image');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
