import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/section/[slug].astro', 'utf-8');

describe('Section archive page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('uses StoryCard component', () => {
    expect(astro).toContain('StoryCard');
  });

  it('has archive kicker section', () => {
    expect(astro).toContain('archive-kicker');
  });

  it('has archive title row', () => {
    expect(astro).toContain('archive-title-row');
  });

  it('has archive feature section for lead story', () => {
    expect(astro).toContain('archive-feature');
  });

  it('has archive lower section for remaining stories', () => {
    expect(astro).toContain('archive-lower');
  });

  it('has empty state for sections with no stories', () => {
    expect(astro).toContain('archive-empty');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
