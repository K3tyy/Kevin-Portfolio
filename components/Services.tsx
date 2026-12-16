import React from 'react';
import Reveal from './Reveal';
import { Language, translations } from '../translations';

interface ServicesProps {
  language: Language;
  onSelectCategory?: (category: string) => void;
}

// Same colour per service everywhere: web, DTF, photo & video
const accents = [
  { text: 'text-neon-green', border: 'hover:border-neon-green', button: 'bg-neon-green' },
  { text: 'text-orange-500', border: 'hover:border-orange-500', button: 'bg-orange-500' },
  { text: 'text-cyan-400', border: 'hover:border-cyan-400', button: 'bg-cyan-400' },
];

const Services: React.FC<ServicesProps> = ({ language, onSelectCategory }) => {
  const t = translations[language].services;

  const handleCategoryClick = (category: string) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const projectsSection = document.getElementById('projekti');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="storitve" className="py-24 md:py-32 px-4 sm:px-8 lg:px-16 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-green/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-8 bg-neon-green inline-block"></span>
                <span className="text-neon-green font-mono uppercase tracking-widest text-xs font-bold">
                  {language === 'sl' ? 'Veščine & Storitve' : 'Skills & Services'}
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none">
                {t.title}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-emerald-400 to-cyan-400">
                  {language === 'sl' ? 'Kaj Znam.' : 'What I Do.'}
                </span>
              </h2>
            </div>
            
            <p className="text-zinc-400 max-w-md text-sm sm:text-base border-l-2 border-neon-pink pl-4 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Three services + a coming-soon slot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.items.map((item, idx) => {
            if (item.comingSoon) {
              return (
                <Reveal key={item.id} direction="up" delay={idx * 120} className="h-full">
                  <div className="h-full min-h-[220px] border-2 border-dashed border-zinc-800 p-6 sm:p-8 rounded-sm flex flex-col items-center justify-center text-center">
                    <h3 className="text-2xl sm:text-3xl font-black uppercase text-zinc-500 tracking-tight mb-2">{item.title}</h3>
                    <p className="text-zinc-400 text-sm sm:text-base">{item.desc}</p>
                  </div>
                </Reveal>
              );
            }

            const accent = accents[idx];
            return (
              <Reveal key={item.id} direction="up" delay={idx * 120} className="h-full">
                <div className={`h-full bg-zinc-900 border-2 border-zinc-800 p-6 sm:p-8 rounded-sm flex flex-col justify-between transition-colors duration-300 ${accent.border}`}>
                  <div>
                    <span className={`block text-xs font-mono font-bold tracking-wider mb-4 ${accent.text}`}>{item.tag}</span>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight mb-3">{item.title}</h3>
                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">{item.desc}</p>
                    <ul className="space-y-2.5 mb-8">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-zinc-400">
                          <span className={`font-bold ${accent.text}`}>•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => handleCategoryClick(item.categoryFilter)}
                      className={`px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider rounded-sm transition-colors text-black hover:bg-white ${accent.button}`}
                    >
                      {item.ctaText} →
                    </button>
                    <a href="#kontakt" className="text-sm text-zinc-400 hover:text-white underline underline-offset-4 py-1">
                      {t.viewPricing}
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
