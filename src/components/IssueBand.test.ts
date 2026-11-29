import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

const astro = readFileSync('./src/components/IssueBand.astro', 'utf-8');

describe('IssueBand.astro', () => {
  it('has interface Props', () => {
    expect(astro).toContain('interface Props');
  });

  it('renders issue cover frame', () => {
    expect(astro).toContain('cover-frame');
  });

  it('renders issue title', () => {
    expect(astro).toContain('ISSUE');
    expect(astro).toContain('NO. 01');
  });

  it('renders CTA button to issue', () => {
    expect(astro).toContain('/issue/');
    expect(astro).toContain('button');
  });

  it('has scoped <style> block', () => {
    expect(astro).toContain('<style>');
  });
});
