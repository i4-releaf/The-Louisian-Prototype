import { describe, it, expect } from 'vitest';
import { sections, sectionSlug } from '../../data/sections';

describe('sections', () => {
  it('exports the 8 editorial sections in order', () => {
    expect(sections).toEqual([
      'News',
      'Features',
      'Sports',
      'Sci-Tech',
      'Editorial',
      'Opinion',
      'Cartoon',
      'Multimedia',
    ]);
  });
});

describe('sectionSlug', () => {
  it('converts News to news', () => {
    expect(sectionSlug('News')).toBe('news');
  });

  it('converts Sci-Tech to sci-tech', () => {
    expect(sectionSlug('Sci-Tech')).toBe('sci-tech');
  });

  it('converts Editorial to editorial', () => {
    expect(sectionSlug('Editorial')).toBe('editorial');
  });

  it('converts Multimedia to multimedia', () => {
    expect(sectionSlug('Multimedia')).toBe('multimedia');
  });
});
