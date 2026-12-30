import React, { useState } from 'react';
import Reveal from './Reveal';
import { Language, Translations, translations } from '../translations';
import { APPS, DTF_VIDEOS, SITE_URL, WEBSITES, YOUTUBE_VIDEO_TITLE, YOUTUBE_VIDEO_URL, type DtfVideo } from '../siteConfig';

interface ProjectsProps {
  language: Language;
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
}

type ProjectsText = Translations['projects'];

// Every category uses the same small cards: up to 21rem wide, as many per row as fit, centered.
const CARD_GRID = 'grid gap-5 sm:gap-6 justify-center grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),21rem))]';
const CARD = 'bg-zinc-900 border-2 border-zinc-800 rounded-sm overflow-hidden transition-colors';

/** Accepts watch, youtu.be, shorts, live and embed links. */
const getYouTubeId = (url: string): string | null =>
  url.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/)?.[1] ?? null;

const PendingCard: React.FC<{ title?: string; text: string; badge: string }> = ({ title, text, badge }) => (
  <div className="h-full min-h-[14rem] bg-zinc-900 border-2 border-dashed border-zinc-800 rounded-sm p-6 flex flex-col items-center justify-center text-center">
    <img src="/keti_studios_logo-320.webp" alt="" width={320} height={147} loading="lazy" className="w-28 h-auto opacity-25 mb-4" />
    {title && <h3 className="text-lg font-black uppercase text-white mb-1.5">{title}</h3>}
    <p className="text-sm text-zinc-400 max-w-xs">{text}</p>
    <span className="mt-4 text-xs font-bold text-cream border border-zinc-700 rounded-full px-3 py-1">{badge}</span>
  </div>
);

const Websites: React.FC<{ language: Language; t: ProjectsText }> = ({ language, t }) => {
  if (WEBSITES.length === 0) {
    return <div className={CARD_GRID}><PendingCard text={t.webPending} badge={t.comingSoonBadge} /></div>;
  }
  return (
    <div className={CARD_GRID}>
      {WEBSITES.map((site) => (
        <a
          key={site.url}
          href={language === 'en' && site.urlEn ? site.urlEn : site.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group ${CARD} hover:border-neon-green flex flex-col`}
        >
          {site.image && (
            <div className="overflow-hidden">
              <img src={site.image} alt={site.title} width={800} height={450} loading="lazy" className="w-full aspect-video object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            </div>
          )}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-lg font-black uppercase tracking-tight text-white">{site.title}</h3>
            <p className="text-sm text-zinc-300 leading-relaxed mt-1.5 mb-4">
              {language === 'sl' ? site.descriptionSl : site.descriptionEn}
            </p>
            <span className="mt-auto text-sm font-bold text-neon-green group-hover:text-white transition-colors">{t.visitSite} ↗</span>
            <span className="text-xs font-mono text-zinc-400 mt-1 break-all">{site.url.replace(/^https?:\/\/|\/$/g, '')}</span>
          </div>
        </a>
      ))}
    </div>
  );
};

const DtfCard: React.FC<{ video: DtfVideo; language: Language; t: ProjectsText; className?: string }> = ({ video, language, t, className = '' }) => {
  const [choosing, setChoosing] = useState(false);
  const title = language === 'sl' ? video.titleSl : video.titleEn;
  const links = [
    { name: 'Instagram', url: video.instagram },
    { name: 'TikTok', url: video.tiktok },
  ];

  return (
    <div className={className}>
      <div className="relative w-full aspect-[9/16] bg-zinc-900 border-2 border-zinc-800 hover:border-orange-500 transition-colors rounded-sm overflow-hidden">
        {choosing ? (
          <div className="absolute inset-0 p-3 sm:p-4 flex flex-col items-center justify-center gap-2.5">
            <p className="text-sm font-bold text-white text-center mb-1">{t.chooseApp}</p>
            {links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 text-center text-sm font-bold bg-orange-500 hover:bg-white text-black rounded-sm transition-colors"
              >
                {link.name} ↗
              </a>
            ))}
            <button onClick={() => setChoosing(false)} aria-label={language === 'sl' ? 'Zapri' : 'Close'} className="mt-2 w-10 h-10 text-zinc-400 hover:text-white">✕</button>
          </div>
        ) : (
          <button onClick={() => setChoosing(true)} aria-label={`${t.watchVideo}: ${title}`} className="absolute inset-0 w-full h-full">
            {/* The covers already include a play icon */}
            <img src={video.preview} alt="" width={360} height={640} loading="lazy" className="w-full h-full object-cover" />
          </button>
        )}
      </div>
      <h4 className="mt-2.5 text-sm font-bold text-white">{title}</h4>
    </div>
  );
};

const DtfVideos: React.FC<{ language: Language; t: ProjectsText }> = ({ language, t }) => {
  if (DTF_VIDEOS.length === 0) {
    return <PendingCard text={t.dtfPending} badge={t.comingSoonBadge} />;
  }
  return (
    <div>
      <div className="text-center mb-6">
        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-1.5">{t.dtfTitle}</h3>
        <p className="text-sm text-zinc-300 leading-relaxed">{t.dtfDesc}</p>
      </div>
      {/* Phone-shaped videos: two side by side on a phone (an odd last one centered below them),
          12rem wide and centered in rows on bigger screens */}
      <div className="grid gap-4 grid-cols-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-6">
        {DTF_VIDEOS.map((video, i) => (
          <DtfCard
            key={video.preview}
            video={video}
            language={language}
            t={t}
            className={`sm:w-48 ${DTF_VIDEOS.length % 2 === 1 && i === DTF_VIDEOS.length - 1 ? 'col-span-2 justify-self-center w-[calc(50%-0.5rem)]' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};

const PhotoVideo: React.FC<{ t: ProjectsText }> = ({ t }) => {
  const videoId = getYouTubeId(YOUTUBE_VIDEO_URL);
  return (
    <div className={CARD_GRID}>
      {videoId ? (
        <div className={`${CARD} flex flex-col`}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title={YOUTUBE_VIDEO_TITLE}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full aspect-video block"
          />
          <div className="p-5">
            <h3 className="text-lg font-black uppercase tracking-tight text-white">{YOUTUBE_VIDEO_TITLE}</h3>
            <p className="text-sm text-zinc-300 mt-1">{t.videoDesc}</p>
          </div>
        </div>
      ) : (
        <PendingCard title={t.videoTitle} text={t.videoPending} badge={t.comingSoonBadge} />
      )}
      <PendingCard title={t.photosTitle} text={t.photosPending} badge={t.comingSoonBadge} />
    </div>
  );
};

const Apps: React.FC<{ language: Language; t: ProjectsText }> = ({ language, t }) => (
  <div className={`${CARD_GRID} items-start`}>
    {APPS.map((app) => (
      <a
        key={app.path}
        href={`${SITE_URL}${app.path}`}
        className={`group ${CARD} hover:border-neon-pink flex flex-col`}
      >
        {app.image && (
          <div className="overflow-hidden">
            <img src={app.image} alt="" width={800} height={450} loading="lazy" className="w-full aspect-video object-cover object-top transition-transform duration-500 group-hover:scale-105" />
          </div>
        )}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-4">
            <img src={`${SITE_URL}${app.icon}`} alt="" width={56} height={56} loading="lazy" className="w-14 h-14 rounded-xl shrink-0" />
            <h3 className="text-lg font-black uppercase tracking-tight text-white">{app.name}</h3>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mt-3 mb-4">
            {language === 'sl' ? app.descriptionSl : app.descriptionEn}
          </p>
          <span className="mt-auto text-sm font-bold text-neon-pink group-hover:text-white transition-colors">{t.openApp} →</span>
          <span className="text-xs font-mono text-zinc-400 mt-1 break-all">ketistudios.com{app.path.replace(/\/$/, '')}</span>
        </div>
      </a>
    ))}
  </div>
);

const Projects: React.FC<ProjectsProps> = ({ language, activeFilter = 'web', onFilterChange }) => {
  const t = translations[language].projects;

  const categories = [
    { id: 'web', icon: '💻', label: t.filters.web, active: 'bg-neon-green/10 border-neon-green', hover: 'hover:border-neon-green' },
    { id: 'keti', icon: '👕', label: t.filters.keti, active: 'bg-orange-500/10 border-orange-500', hover: 'hover:border-orange-500' },
    { id: 'photo', icon: '📸', label: t.filters.photoVideo, active: 'bg-cyan-500/10 border-cyan-400', hover: 'hover:border-cyan-400' },
    { id: 'apps', icon: '📱', label: t.filters.apps, active: 'bg-neon-pink/10 border-neon-pink', hover: 'hover:border-neon-pink' },
  ];

  return (
    <section id="projekti" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 lg:px-16 bg-background border-t border-zinc-900 relative">
      <div className="max-w-site mx-auto">

        <Reveal direction="down" className="mb-10 text-center">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white mb-4">
            {t.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-emerald-400 to-cyan-400">
              {t.titleHighlight}
            </span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">{t.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onFilterChange?.(category.id)}
              aria-pressed={activeFilter === category.id}
              className={`px-3 sm:px-5 py-3 rounded-sm border-2 transition-colors duration-300 flex items-center justify-center gap-2 ${
                activeFilter === category.id ? category.active : `bg-zinc-900 border-zinc-800 ${category.hover}`
              }`}
            >
              <span className="text-lg leading-none" aria-hidden="true">{category.icon}</span>
              <span className="font-black uppercase text-sm sm:text-base text-white whitespace-nowrap">{category.label}</span>
            </button>
          ))}
        </div>

        {/* All tabs are in the page so search engines can read them; only the chosen one is shown */}
        <div hidden={activeFilter !== 'web'}><Websites language={language} t={t} /></div>
        <div hidden={activeFilter !== 'keti'}><DtfVideos language={language} t={t} /></div>
        <div hidden={activeFilter !== 'photo'}><PhotoVideo t={t} /></div>
        <div hidden={activeFilter !== 'apps'}><Apps language={language} t={t} /></div>

        {/* Bottom CTA to inquire */}
        <Reveal direction="up" delay={200} className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 bg-zinc-900 border border-zinc-800 rounded-sm">
            <span className="text-sm text-zinc-300">
              {language === 'sl' ? 'Imaš idejo za projekt ali želiš sodelovati?' : 'Have an idea or want to collaborate?'}
            </span>
            <a
              href="#kontakt"
              className="px-5 py-2.5 bg-neon-green hover:bg-white text-black font-bold uppercase tracking-wider text-xs font-mono rounded-sm transition-colors"
            >
              {language === 'sl' ? 'Pošlji povpraševanje' : 'Send Inquiry'} →
            </a>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Projects;
