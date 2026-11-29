import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/contact.astro', 'utf-8');

describe('Contact page', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has contact form', () => {
    expect(astro).toContain('form');
    expect(astro).toContain('input');
    expect(astro).toContain('textarea');
  });

  it('has no false success claim', () => {
    expect(astro).not.toContain('message sent');
    expect(astro).not.toContain('submitted successfully');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
