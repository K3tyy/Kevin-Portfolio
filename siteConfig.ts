// Vse povezave na enem mestu. / All links in one place.

export const SITE_URL = 'https://ketistudios.com';

export const CONTACT_EMAIL = 'info@ketistudios.com';

// https://web3forms.com delivers the contact form to the address its key was created with.
// The access key is public by design: it can only send messages to that inbox.
export const CONTACT_ENDPOINT = 'https://api.web3forms.com/submit';
export const CONTACT_ACCESS_KEY = '5a286054-ff53-46b3-84f2-9f0e6707f4c5';

export const SOCIALS = {
  tiktok: 'https://www.tiktok.com/@ketistudios',
  instagram: 'https://www.instagram.com/ketistudios',
  youtube: 'https://www.youtube.com/@ketistudios',
  facebook: 'https://www.facebook.com/profile.php?id=61597239714156',
};

export interface WebsiteProject {
  url: string;
  /** Address that opens the site in English, if it has one */
  urlEn?: string;
  title: string;
  descriptionSl: string;
  descriptionEn: string;
  /** Screenshot in /public, e.g. "/work/example.webp": 800 x 450 (16:9), so the page stays light */
  image?: string;
  /** A real client's site (not a demo): the client is its publisher, Keti Studios made it */
  client?: boolean;
}

// While empty, the showcase says "coming soon".
export const WEBSITES: WebsiteProject[] = [
  {
    // Client site on its own domain; the footer credits Keti Studios.
    url: 'https://mizarstvokosi.si/',
    title: 'Mizarstvo Kosi',
    descriptionSl: 'Spletna stran za MK Mizarstvo Kristjan Kosi, družinsko mizarstvo s pohištvom po meri: svoja podstran za vsako od osmih storitev, galerija del, zgodba podjetja in kontakt. V slovenščini.',
    descriptionEn: 'Website for MK Mizarstvo Kristjan Kosi, a family carpentry business making custom furniture: a page for each of its eight services, a gallery, the company story and contact details. In Slovenian.',
    image: '/work/mizarstvo-kosi.webp',
    client: true,
  },
  {
    // Deploys itself into burger-place/ of the K3tyy/ketistudios.com repo, like the apps below.
    url: `${SITE_URL}/burger-place/`,
    urlEn: `${SITE_URL}/burger-place/?lang=en`,
    title: 'Burger Place',
    descriptionSl: 'Demo stran za izmišljeno restavracijo: meni po kategorijah, prikaz, ali je lokal odprt, galerija in zemljevid. V slovenščini in angleščini.',
    descriptionEn: 'Demo site for a fictional restaurant: a menu by category, a live open or closed sign, a gallery and a map. In Slovenian and English.',
    image: '/work/burger-place.webp',
  },
  {
    // Deploys itself into tattoart/ of the K3tyy/ketistudios.com repo (source: K3tyy/tattoart).
    url: `${SITE_URL}/tattoart/`,
    urlEn: `${SITE_URL}/tattoart/?lang=en`,
    title: 'Nocturne Ink',
    descriptionSl: 'Demo stran za izmišljen tattoo studio: galerija del s filtri in povečavo, predstavitev studia, potek dela, delovni čas s prikazom, ali je studio odprt, in pogosta vprašanja. V slovenščini in angleščini.',
    descriptionEn: 'Demo site for a fictional tattoo studio: a gallery with filters and a lightbox, the studio story, the booking process, opening hours with a live open or closed sign, and an FAQ. In Slovenian and English.',
    image: '/work/tattoart.webp',
  },
  {
    // Deploys itself into autostudio/ of the K3tyy/ketistudios.com repo (source: K3tyy/autostudio).
    url: `${SITE_URL}/autostudio/`,
    urlEn: `${SITE_URL}/autostudio/?lang=en`,
    title: 'Obsidian Auto Studio',
    descriptionSl: 'Demo stran za izmišljen studio za nego avtomobilov: drsnik pred in po korekciji laka, cenik paketov, izračun ponudbe glede na velikost vozila in potek dela. V slovenščini in angleščini.',
    descriptionEn: 'Demo site for a fictional car detailing studio: a before and after slider for paint correction, package prices, a quote calculator based on vehicle size, and the step-by-step process. In Slovenian and English.',
    image: '/work/autostudio.webp',
  },
];

// Embedded as a player in the showcase.
export const YOUTUBE_VIDEO_URL: string = 'https://youtu.be/Jvt0mkw1ibY';
export const YOUTUBE_VIDEO_TITLE = 'Cinematic Morning Routine';

export interface DtfVideo {
  titleSl: string;
  titleEn: string;
  instagram: string;
  tiktok: string;
  /** Cover image in /public, 360 x 640 */
  preview: string;
}

// Each video is posted on both platforms; the visitor picks where to watch.
export const DTF_VIDEOS: DtfVideo[] = [
  {
    titleSl: '1. del: Barcelona majica',
    titleEn: 'Part 1: Barcelona shirt',
    instagram: 'https://www.instagram.com/reel/DgYHMQeMYVp/',
    tiktok: 'https://www.tiktok.com/@ketistudios/video/7714034815778950433',
    preview: '/work/dtf-barcelona.jpg',
  },
  {
    titleSl: '2. del: Lamine Yamal majica',
    titleEn: 'Part 2: Lamine Yamal shirt',
    instagram: 'https://www.instagram.com/reel/Dgp8gKKot-s/',
    tiktok: 'https://www.tiktok.com/@ketistudios/video/7716607835332758817',
    preview: '/work/dtf-yamal.jpg',
  },
  {
    titleSl: '3. del: majica za 60. rojstni dan',
    titleEn: 'Part 3: 60th birthday shirt',
    instagram: 'https://www.instagram.com/reel/DhczA0fsj-O/',
    tiktok: 'https://www.tiktok.com/@ketistudios/video/7723936178029759783',
    preview: '/work/dtf-60-rojstni-dan.webp',
  },
  {
    titleSl: '4. del: majica za 3. rojstni dan nečakinje',
    titleEn: "Part 4: my niece's 3rd birthday shirt",
    instagram: 'https://www.instagram.com/reel/DhibmxnsiMW/',
    tiktok: 'https://www.tiktok.com/@ketistudios/video/7724742496219155751',
    preview: '/work/dtf-3-rojstni-dan.jpg',
  },
];

export interface AppProject {
  name: string;
  /** Sub-page on ketistudios.com; the app deploys itself into that folder of the K3tyy/ketistudios.com repo. */
  path: string;
  icon: string;
  descriptionSl: string;
  descriptionEn: string;
  /** Screenshot in /public, e.g. "/work/example.webp": 800 x 450 (16:9) */
  image?: string;
}

export const APPS: AppProject[] = [
  {
    name: 'ErasmusGo',
    path: '/erasmusgo/',
    icon: '/erasmusgo/icon-192.png',
    descriptionSl: 'Mladinske izmenjave, usposabljanja in prostovoljstvo Erasmus+ na enem mestu. Poiščeš projekte, ki so odprti za tvojo državo.',
    descriptionEn: 'Erasmus+ youth exchanges, training courses and volunteering in one app. Find the projects open for your country.',
  },
  {
    name: 'Ajde!',
    path: '/ajde/',
    icon: '/ajde/icons/icon-192.png',
    descriptionSl: '13 družabnih iger za en telefon. Brez kart in brez registracije: igraš kar v brskalniku, v slovenščini ali angleščini.',
    descriptionEn: '13 party games for one phone. No cards, no sign-up: play right in your browser, in English or Slovenian.',
  },
  {
    name: 'GateDrop',
    path: '/gatedrop/',
    icon: '/gatedrop/icon-192.png',
    descriptionSl: 'Poceni leti iz Ljubljane in bližnjih letališč v 54 krajev. Izbereš kraj, mesec in število noči, aplikacija pa pokaže vse možnosti od najcenejše naprej.',
    descriptionEn: 'Cheap flights from Ljubljana and nearby airports to 54 places. Pick a place, a month and the number of nights, and see every option, cheapest first.',
    image: '/work/gatedrop-app.webp',
  },
];
