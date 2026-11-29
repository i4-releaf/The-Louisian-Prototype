import { sections } from './sections';

export type Story = {
  title: string;
  section: (typeof sections)[number];
  date: string;
  slug: string;
  dek: string;
  image?: string;
};

export const stories: Story[] = [
  {
    title: 'A campus in conversation',
    section: 'News',
    date: 'PLACEHOLDER • 4 MIN READ',
    slug: 'campus-in-conversation',
    dek:
      'A sample stand-in for a reported story about the questions shaping campus life.',
  },
  {
    title: 'The stories between classes',
    section: 'Features',
    date: 'PLACEHOLDER • 6 MIN READ',
    slug: 'stories-between-classes',
    dek:
      'An illustrative feature placeholder about the everyday rhythms of student life.',
  },
  {
    title: 'The work behind the game',
    section: 'Sports',
    date: 'PLACEHOLDER • 3 MIN READ',
    slug: 'work-behind-the-game',
    dek:
      'A sample sports feature slot for coverage, analysis and campus athletics.',
  },
  {
    title: 'Small questions, larger discoveries',
    section: 'Sci-Tech',
    date: 'PLACEHOLDER • 5 MIN READ',
    slug: 'small-questions',
    dek:
      'A replaceable space for student reporting on science, technology and ideas.',
  },
  {
    title: 'An editorial desk, still taking shape',
    section: 'Editorial',
    date: 'PLACEHOLDER • EDITORIAL',
    slug: 'editorial-desk',
    dek:
      'A clearly marked sample headline reserved for a future staff editorial.',
  },
  {
    title: 'What a campus owes its readers',
    section: 'Opinion',
    date: 'PLACEHOLDER • 4 MIN READ',
    slug: 'campus-owes-readers',
    dek:
      'Opinion placeholder. Replace with a clearly attributed, edited contribution.',
  },
  {
    title: 'One panel, many questions',
    section: 'Cartoon',
    date: 'PLACEHOLDER • CARTOON',
    slug: 'one-panel-many-questions',
    dek:
      'A reserved space for an original cartoon and its artist credit.',
  },
  {
    title: 'Listen closely: a sound desk preview',
    section: 'Multimedia',
    date: 'PLACEHOLDER • AUDIO',
    slug: 'sound-desk-preview',
    dek:
      'A reserved space for a verified student audio or video feature.',
  },
];
