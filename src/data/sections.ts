export const sections = [
  'News',
  'Features',
  'Sports',
  'Sci-Tech',
  'Editorial',
  'Opinion',
  'Cartoon',
  'Multimedia',
];

export const sectionSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z]+/g, '-');
