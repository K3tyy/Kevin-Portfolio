// Vse povezave na enem mestu. / All links in one place.

export const CONTACT_EMAIL = 'info@ketistudios.com';

export const SOCIALS = {
  tiktok: 'https://www.tiktok.com/@ketistudios',
  instagram: 'https://www.instagram.com/ketistudios',
  facebook: 'https://www.facebook.com/profile.php?id=61597239714156',
};

export interface WebsiteProject {
  url: string;
  title: string;
  descriptionSl: string;
  descriptionEn: string;
  /** Screenshot in /public, e.g. "work/example.jpg" */
  image?: string;
}

// TODO: add the real websites here. While empty, the showcase says "coming soon".
export const WEBSITES: WebsiteProject[] = [];

// Embedded as a player in the showcase.
export const YOUTUBE_VIDEO_URL: string = 'https://youtu.be/Jvt0mkw1ibY';
export const YOUTUBE_VIDEO_TITLE = 'Cinematic Morning Routine';

export interface DtfVideo {
  titleSl: string;
  titleEn: string;
  instagram: string;
  tiktok: string;
  /** Cover image in /public */
  preview: string;
}

// Each video is posted on both platforms; the visitor picks where to watch.
export const DTF_VIDEOS: DtfVideo[] = [
  {
    titleSl: '1. del: Barcelona majica',
    titleEn: 'Part 1: Barcelona shirt',
    instagram: 'https://www.instagram.com/reel/DgYHMQeMYVp/',
    tiktok: 'https://www.tiktok.com/@ketistudios/video/7714034815778950433',
    preview: 'work/dtf-barcelona.jpg',
  },
  {
    titleSl: '2. del: Lamine Yamal majica',
    titleEn: 'Part 2: Lamine Yamal shirt',
    instagram: 'https://www.instagram.com/reel/Dgp8gKKot-s/',
    tiktok: 'https://www.tiktok.com/@ketistudios/video/7716607835332758817',
    preview: 'work/dtf-yamal.jpg',
  },
];
