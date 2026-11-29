/**
 * Generate OG (social card) images for all articles.
 * Creates SVG files in public/og/[slug].svg for use as og:image meta tags.
 * SVG is used instead of PNG to avoid image processing dependencies — SVGs are
 * valid images, infinitely scalable, and tiny on disk.
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

const ARTICLES_DIR = path.join(__dirname, '..', 'src', 'content', 'articles');
const STORIES_TS = path.join(__dirname, '..', 'src', 'data', 'stories.ts');
const OG_DIR = path.join(__dirname, '..', 'public', 'og');

// Section color mapping (matches global.css design tokens)
const sectionColors = {
  news: '#1F6FEB',
  feature: '#7C3AED',
  sports: '#DC2626',
  'sci-tech': '#059669',
  editorial: '#B45309',
  column: '#DB2777',
  cartoon: '#6B7280',
  multimedia: '#0891B2',
};

function escapeXml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function generateOgSvg({ title, section, publishedAt }) {
  const color = sectionColors[section.toLowerCase()] || '#8A6D1F';
  const escapedTitle = escapeXml(title);
  const sectionLabel = section.charAt(0).toUpperCase() + section.slice(1);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#0F2342;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#081426;stop-opacity:1" />
      </linearGradient>
    </defs>
    <!-- Background -->
    <rect width="1200" height="630" fill="url(#bgGradient)" />
    <!-- Gold accent bar -->
    <rect x="0" y="0" width="1200" height="8" fill="${color}" />
    <rect x="0" y="622" width="1200" height="8" fill="${color}" />
    <!-- The Louisian wordmark -->
    <text x="60" y="120" font-family="Playfair Display, serif" font-size="56" font-weight="900" fill="#FFFDF8" letter-spacing="0.35em">THE</text>
    <text x="60" y="185" font-family="Playfair Display, serif" font-size="64" font-weight="900" fill="#FBBF24" letter-spacing="0.04em">LOUISIAN</text>
    <text x="60" y="215" font-family="Montserrat, sans-serif" font-size="16" font-weight="600" fill="#BFDBFE" letter-spacing="0.17em">Verum Praenuntiae</text>
    <!-- Section label -->
    <rect x="60" y="260" width="4" height="32" fill="${color}" />
    <text x="74" y="284" font-family="Montserrat, sans-serif" font-size="14" font-weight="800" fill="${color}" letter-spacing="0.14em" text-transform="uppercase">${escapeXml(sectionLabel)}</text>
    <!-- Title -->
    <text x="60" y="340" font-family="Playfair Display, serif" font-size="48" font-weight="700" fill="#FFFDF8" line-height="1.2">${escapeXml(title)}</text>
    <!-- Footer -->
    <text x="60" y="590" font-family="Montserrat, sans-serif" font-size="14" font-weight="600" fill="#BFDBFE" letter-spacing="0.12em">THE LOUISIAN · SLU BEdS · Senior High Department</text>
    <text x="60" y="612" font-family="Montserrat, sans-serif" font-size="12" font-weight="600" fill="#BFDBFE" opacity="0.7">Saint Louis University BEdS · Baguio, Philippines</text>
  </svg>`;
}

// Ensure output directory exists
if (!fs.existsSync(OG_DIR)) {
  fs.mkdirSync(OG_DIR, { recursive: true });
}

let generated = 0;
const generatedSlugs = new Set();

// 1. Read Markdown articles from content collections
const articleFiles = glob.sync('**/*.md', { cwd: ARTICLES_DIR });

for (const file of articleFiles) {
  const filePath = path.join(ARTICLES_DIR, file);
  const content = fs.readFileSync(filePath, 'utf-8');

  // Parse frontmatter (simple regex extraction)
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) continue;

  const frontmatter = frontmatterMatch[1];
  const titleMatch = frontmatter.match(/title:\s*(.+)/);
  const sectionMatch = frontmatter.match(/section:\s*(.+)/);
  const publishedAtMatch = frontmatter.match(/publishedAt:\s*(.+)/);

  if (!titleMatch || !sectionMatch) continue;

  const title = titleMatch[1].trim().replace(/^['"]|['"]$/g, '');
  const section = sectionMatch[1].trim();
  const slug = path.basename(file, '.md');

  if (generatedSlugs.has(slug)) continue;
  generatedSlugs.add(slug);

  const svg = generateOgSvg({ title, section, publishedAt: publishedAtMatch ? publishedAtMatch[1].trim() : '' });

  const outputPath = path.join(OG_DIR, `${slug}.svg`);
  fs.writeFileSync(outputPath, svg);
  generated++;
}

// 2. Read stories from src/data/stories.ts (hardcoded placeholder data)
const storiesTsContent = fs.readFileSync(STORIES_TS, 'utf-8');

// Extract title, section, slug from each story object using regex
// Within each story object, title comes before section which comes before slug
const storyPattern = /title:\s*'([^']*)'[\s\S]*?section:\s*'([^']*)'[\s\S]*?slug:\s*'([^']*)'/g;
let match;
while ((match = storyPattern.exec(storiesTsContent)) !== null) {
  const title = match[1];
  const section = match[2];
  const slug = match[3];

  if (generatedSlugs.has(slug)) continue;
  generatedSlugs.add(slug);

  const svg = generateOgSvg({ title, section, publishedAt: '' });

  const outputPath = path.join(OG_DIR, `${slug}.svg`);
  fs.writeFileSync(outputPath, svg);
  generated++;
}

console.log(`Generated ${generated} OG images in ${OG_DIR}`);
