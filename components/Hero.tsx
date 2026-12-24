import React from 'react';
import Reveal from './Reveal';
import { Language, translations } from '../translations';

interface HeroProps {
  language: Language;
}

const lineColors = ['text-neon-green', 'text-orange-500', 'text-cyan-400'];

const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = translations[language].hero;

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-8 lg:px-16 pt-28 pb-20 overflow-hidden">

      {/* Background glow ambiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] md:w-[45vw] md:h-[45vw] bg-neon-green/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>

      <div className="w-full max-w-site mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Logo: above the headline on phones, beside it on desktop */}
          <Reveal atLoad direction="up" delay={100} className="lg:col-span-6 lg:order-2">
            <img
              src="/keti_studios_logo.webp"
              srcSet="/keti_studios_logo-700.webp 700w, /keti_studios_logo.webp 1400w"
              sizes="(min-width: 1024px) 41vw, (min-width: 640px) 28rem, 21.25rem"
              alt="Keti Studios"
              width={1400}
              height={641}
              fetchPriority="high"
              className="w-full max-w-[21.25rem] sm:max-w-md lg:max-w-none h-auto"
            />
          </Reveal>

          <div className="lg:col-span-6 lg:order-1">
            <Reveal atLoad direction="up" delay={200}>
              <h1 className="text-5xl sm:text-7xl leading-[0.95] font-black uppercase tracking-tighter text-cream">
                {t.titleLead}
                {t.titleLines.map((line, i) => (
                  <span key={line} className={`block ${lineColors[i]}`}>{line}</span>
                ))}
              </h1>
            </Reveal>

            <Reveal atLoad direction="up" delay={350} className="mt-6 md:mt-8 max-w-xl">
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                {t.bio}
              </p>
            </Reveal>

            <Reveal atLoad direction="up" delay={500} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projekti"
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-neon-green hover:bg-white text-black font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors duration-300 text-center"
              >
                {t.exploreWork}
              </a>
              <a
                href="#kontakt"
                className="px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-zinc-700 text-white font-bold uppercase tracking-wider text-xs sm:text-sm hover:border-cream hover:text-cream transition-colors duration-300 text-center bg-zinc-900/50"
              >
                {t.contactMe}
              </a>
            </Reveal>
          </div>
        </div>

        {/* Age + the three services */}
        <Reveal atLoad direction="up" delay={650} className="mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 pt-6 border-t border-zinc-800">
            <div>
              <span className="block text-xl sm:text-2xl font-black text-cream">{t.age}</span>
              <span className="block text-xs sm:text-sm text-zinc-400 mt-1">{t.ageLabel}</span>
            </div>
            {t.highlights.map((item, i) => (
              <a key={item.title} href="#storitve" className="group">
                <span className={`block text-xl sm:text-2xl font-black ${lineColors[i]}`}>{item.title}</span>
                <span className="block text-xs sm:text-sm text-zinc-400 group-hover:text-white transition-colors mt-1">{item.label}</span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal atLoad direction="up" delay={750} className="mt-8">
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
            <span>{t.status}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
