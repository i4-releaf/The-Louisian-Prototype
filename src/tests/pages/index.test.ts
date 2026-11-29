import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/pages/index.astro', 'utf-8');

describe('Homepage', () => {
  it('uses Layout component', () => {
    expect(astro).toContain('Layout');
  });

  it('uses Masthead component', () => {
    expect(astro).toContain('Masthead');
  });

  it('uses Footer component', () => {
    expect(astro).toContain('Footer');
  });

  it('has front page above-fold section', () => {
    expect(astro).toContain('front-above-fold');
  });

  it('has inside-this-edition desk cards', () => {
    expect(astro).toContain('inside-desk');
  });

  it('has front page newsletter band', () => {
    expect(astro).toContain('front-newsletter');
  });

  it('has current issue and PDF actions in the edition strip', () => {
    expect(astro).toContain('edition-strip');
    expect(astro).toContain('Read the issue');
    expect(astro).toContain('/issues/vol-04-issue-01/pdf/');
  });

  it('has a numbered text-only headline rail without the repeated issue card', () => {
    expect(astro).toContain('front-headline-rail');
    expect(astro).toContain('front-headline-item');
    expect(astro).not.toContain('IssueBand');
    expect(astro).not.toContain('<header class="front-flag wrap">');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
