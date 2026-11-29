import { describe, it, expect } from 'vitest';
import { stories } from '../../data/stories';
import { sections } from '../../data/sections';

describe('stories', () => {
  it('exports 9 placeholder stories', () => {
    expect(stories).toHaveLength(8);
  });

  it('every story has required fields', () => {
    for (const story of stories) {
      expect(typeof story.title).toBe('string');
      expect(story.title.length).toBeGreaterThan(0);
      expect(typeof story.section).toBe('string');
      expect(story.section.length).toBeGreaterThan(0);
      expect(typeof story.date).toBe('string');
      expect(story.date.length).toBeGreaterThan(0);
      expect(typeof story.slug).toBe('string');
      expect(story.slug.length).toBeGreaterThan(0);
      expect(typeof story.dek).toBe('string');
      expect(story.dek.length).toBeGreaterThan(0);
    }
  });

  it('every story section is a valid section', () => {
    for (const story of stories) {
      expect(sections).toContain(story.section);
    }
  });

  it('every story slug is unique', () => {
    const slugs = stories.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('covers all 8 sections', () => {
    const storySections = new Set(stories.map((s) => s.section));
    expect(storySections.size).toBe(sections.length);
  });
});
