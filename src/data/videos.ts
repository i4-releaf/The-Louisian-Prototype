export type Video = {
  title: string;
  section: string;
  date: string;
  slug: string;
  dek: string;
  videoUrl: string;
  thumbnail?: string;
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
    thumbnail: 'https://picsum.photos/seed/foundation-week-day-3-video/800/600',
    duration: '3:45',
  },
  {
    title: 'LANDAS 2026: Day 2 Highlights!',
    section: 'Multimedia',
    date: 'November 17, 2026',
    slug: 'landas-2026-day-2-video',
    dek: 'Grade 12 students explored Science, Technology, Engineering, and Mathematics.',
    videoUrl: 'https://www.facebook.com/share/v/1ALSHMFRLt/',
    thumbnail: 'https://picsum.photos/seed/landas-2026-day-2-video/800/600',
    duration: '2:30',
  },
  {
    title: 'LANDAS 2026: Day 1 Highlights!',
    section: 'Multimedia',
    date: 'November 17, 2026',
    slug: 'landas-2026-day-1-video',
    dek: 'Grade 12 students explored their strengths and discovered academic opportunities.',
    videoUrl: 'https://www.facebook.com/share/v/1cjATsjTtF/',
    thumbnail: 'https://picsum.photos/seed/landas-day-1-video/800/600',
    duration: '2:15',
  },
];
