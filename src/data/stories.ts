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
  {
    title: 'A Legacy of Excellence, A Celebration of the Arts: SLU BEdS Foundation Week Day 3!',
    section: 'Features',
    date: 'November 28, 2026',
    slug: 'slu-foundation-week-day-3',
    dek: 'Saint Louis University celebrates its 115th Foundation Anniversary with a Science Month exhibit ribbon-cutting and performances by SLU-CCA groups.',
    image: '/images/foundation-week-day-3.jpg',
    body: `The celebration continues as Saint Louis University marks its 115th Foundation Anniversary through another day of meaningful activities on November 25, 2026, commemorating more than a century of faith, service, and excellence.

The occasion also marks the birthday of School Principal Alejandro P. Pablico. The SLU community extends its warmest birthday greetings and wishes him continued success and abundant blessings.

One of the highlights of the day is the ribbon-cutting ceremony for the Science Month Celebration exhibit, led by Sir Alejandro P. Pablico, Ma’am Ria Robles , Ma’am Lorna Lucas, Ma’am Annaliza Pagaling, and Mr. Almark Bisaya. The ceremony was witnessed by the students of 12 STEM B – St. Therese of Lisieux, who joined as spectators in celebrating the exhibit’s presentation.

Adding rhythm and color to the festivities, the Saint Louis University Center of Culture and the Arts (SLU-CCA) takes center stage through a series of musical, dance, and theatrical performances featuring Tanghalang SLU, SLU Symphonic Band, SLU Dance Troupe, SLU Orchestra, and SLU Glee Club!

✍️: Miravalles, G.`,
  },
];
