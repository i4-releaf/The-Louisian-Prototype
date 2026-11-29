import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/article/[slug].astro', 'utf-8');

describe('Article detail page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('uses Photo component', () => {
    expect(astro).toContain('Photo');
  });

  it('has article eyebrow + date', () => {
    expect(astro).toContain('eyebrow');
    expect(astro).toContain('date');
  });

  it('has h1 headline', () => {
    expect(astro).toContain('<h1>');
  });

  it('has article dek', () => {
    expect(astro).toContain('article-dek');
  });

  it('has placeholder disclaimer', () => {
    expect(astro).toContain('placeholder-disclaimer');
  });

  it('has optional figure image with figcaption', () => {
    expect(astro).toContain('figure');
    expect(astro).toContain('figcaption');
  });

  it('has article body with drop cap', () => {
    expect(astro).toContain('article-body');
    expect(astro).toContain('dropcap');
  });

  it('has return link to section', () => {
    expect(astro).toContain('Back to');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
