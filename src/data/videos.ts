export type Video = {
  title: string;
  section: string;
  date: string;
  slug: string;
  dek: string;
  videoUrl: string;
  thumbnail: string;
  duration?: string;
};

export const videos: Video[] = [
  {
    title: 'SLU BEdS Foundation Week Day 3 Celebration',
    section: 'Multimedia',
    date: 'November 25, 2026',
    slug: 'slu-foundation-week-day-3-video',
    dek: 'Ribbon-cutting ceremony for Science Month exhibit and SLU-CCA performances.',
    videoUrl: 'https://www.facebook.com/TheLouisianSenHigh/videos/123456789',
    thumbnail: '/images/foundation-week-day-3.jpg',
    duration: '3:45',
  },
];