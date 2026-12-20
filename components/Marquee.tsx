import React from 'react';

interface MarqueeProps {
  text: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text }) => {
  // Repeat text to ensure continuous scrolling
  const repeatedText = Array(4).fill(text).join(' ');

  // Decorative: the repeated words should not be read out or indexed as headings
  return (
    <div aria-hidden="true" className="w-full bg-neon-green py-3 overflow-hidden border-y-2 border-black rotate-1 scale-105 relative z-20">
      <div className="flex whitespace-nowrap animate-marquee">
        {[0, 1].map((i) => (
          <div key={i} className="text-black font-black uppercase tracking-widest text-xl md:text-2xl mr-4">
            {repeatedText}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
