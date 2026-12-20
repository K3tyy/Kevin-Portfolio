import React from 'react';
import Reveal from './Reveal';
import { Language } from '../translations';

interface TestimonialsProps {
  language: Language;
}

interface Testimonial {
  service: string;
  color: string;
  /** Leave out until there is a real review; the card then invites the first one. */
  review?: { name: string; role: string; quote: string; stars: number };
}

// One slot per service: websites, DTF printing, photo & video.
const getTestimonials = (lang: Language): Testimonial[] => [
  { service: lang === 'sl' ? 'Spletne strani' : 'Websites', color: 'text-neon-green' },
  { service: lang === 'sl' ? 'DTF tisk' : 'DTF printing', color: 'text-orange-500' },
  { service: lang === 'sl' ? 'Foto & video' : 'Photo & video', color: 'text-cyan-400' },
];

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const testimonials = getTestimonials(language);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-16 bg-background relative overflow-hidden border-t border-zinc-900">
      
      <div className="max-w-site mx-auto">
        <Reveal direction="up" className="mb-16 flex flex-col items-start md:items-center md:text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-neon-green"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              {language === 'sl' ? 'Zaupanje & Izkušnje' : 'Trust & Experience'}
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white mb-4">
            {language === 'sl' ? (
              <>Mnenja & <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-100">Odzivi Strank.</span></>
            ) : (
              <><span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-100">Feedback</span> Loop.</>
            )}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl border-l-2 md:border-l-0 border-neon-green pl-4 md:pl-0">
            {language === 'sl'
              ? 'Keti Studios je na začetku, zato tukaj zbiram prva mnenja.'
              : 'Keti Studios is just getting started, so this is where the first reviews will go.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ service, color, review }, index) => (
            <Reveal key={service} direction="up" delay={index * 150} className="h-full">
              <div className="h-full bg-zinc-900/50 border border-zinc-800 p-6 md:p-8 rounded-sm flex flex-col">
                <span className={`text-sm font-bold mb-5 ${color}`}>{service}</span>

                {review ? (
                  <>
                    <div className="flex gap-1 mb-5 text-yellow-500" role="img" aria-label={`${review.stars}/5`}>
                      {[...Array(review.stars)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-zinc-300 mb-8 text-sm sm:text-base leading-relaxed">"{review.quote}"</p>
                    <div className="mt-auto">
                      <h3 className="text-white font-bold text-sm">{review.name}</h3>
                      <span className="text-zinc-400 text-xs">{review.role}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-zinc-400 mb-8 text-sm sm:text-base leading-relaxed">
                      {language === 'sl'
                        ? 'Tukaj še ni mnenja. Sodelujva in bodi prva stranka, ki ga napiše.'
                        : 'No review here yet. Work with me and be the first to write one.'}
                    </p>
                    <a href="#kontakt" className={`mt-auto py-2.5 -mb-2.5 lg:py-0 lg:mb-0 text-sm font-bold hover:text-white transition-colors ${color}`}>
                      {language === 'sl' ? 'Začniva projekt' : 'Start a project'} →
                    </a>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
