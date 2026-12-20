import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Marquee from './components/Marquee';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import { LANGUAGE_PATH, SEO, languageFromPath } from './seo';
import { Language, translations } from './translations';

interface AppProps {
  initialLanguage: Language;
}

function App({ initialLanguage }: AppProps) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [activeProjectFilter, setActiveProjectFilter] = useState<string>('web');

  const marqueeText = translations[language].marquee;

  // Each language has its own address, so both can be found in search
  const changeLanguage = (next: Language) => {
    if (next === language) return;
    window.history.pushState(null, '', LANGUAGE_PATH[next]);
    setLanguage(next);
  };

  useEffect(() => {
    const onPopState = () => setLanguage(languageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = SEO[language].title;
  }, [language]);

  const handleSelectCategory = (category: string) => {
    setActiveProjectFilter(category);
  };

  return (
    <div className="min-h-screen bg-background text-zinc-100 font-sans overflow-x-hidden selection:bg-neon-green selection:text-black">
      {/* Optional Custom Cursor for extra edgy vibe */}
      <CustomCursor />

      {/* Floating / Sticky Navigation with Language Switcher */}
      <Navbar 
        language={language} 
        onLanguageChange={changeLanguage} 
      />

      <main className="w-full">
        {/* Hero Section */}
        <Hero language={language} />

        {/* Dynamic Infinite Marquee */}
        <Marquee text={marqueeText} />

        {/* About */}
        <About language={language} />

        {/* Services */}
        <Services 
          language={language} 
          onSelectCategory={handleSelectCategory}
        />

        {/* Projects & Showcase */}
        <Projects 
          language={language} 
          activeFilter={activeProjectFilter}
          onFilterChange={setActiveProjectFilter}
        />

        {/* Web Pricing & Friendly Consultation */}
        <Pricing language={language} />

        {/* Testimonials */}
        <Testimonials language={language} />

        {/* Contact Form with Topic Dropdown & Socials including TikTok */}
        <Contact language={language} />
      </main>
      
      {/* Footer with TikTok, Instagram, Facebook */}
      <Footer language={language} />

      {/* Floating Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}

export default App;
