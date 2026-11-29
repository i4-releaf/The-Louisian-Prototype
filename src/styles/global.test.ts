import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const css = readFileSync('./src/styles/global.css', 'utf-8');

describe('design tokens', () => {
  it('defines --navy brand color', () => {
    expect(css).toContain('--navy: #0F2342');
  });

  it('defines --paper background color', () => {
    expect(css).toContain('--paper: #FFFDF8');
  });

  it('defines --gold accent color', () => {
    expect(css).toContain('--gold: #FBBF24');
  });

  it('defines --darkgold accent color', () => {
    expect(css).toContain('--darkgold: #8A6D1F');
  });

  it('defines --blue secondary color', () => {
    expect(css).toContain('--blue: #BFDBFE');
  });
});

describe('layout utilities', () => {
  it('defines .wrap container class', () => {
    expect(css).toContain('.wrap');
  });

  it('defines .eyebrow kicker class', () => {
    expect(css).toContain('.eyebrow');
  });

  it('defines .story-status class', () => {
    expect(css).toContain('.story-status');
  });

  it('defines .cover-frame class', () => {
    expect(css).toContain('.cover-frame');
  });

  it('defines .front-mast class', () => {
    expect(css).toContain('.front-mast');
  });

  it('defines .front-stage class', () => {
    expect(css).toContain('.front-stage');
  });
});

describe('motion', () => {
  it('respects prefers-reduced-motion', () => {
    expect(css).toContain('prefers-reduced-motion');
  });
});
