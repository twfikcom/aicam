import React from 'react';
import { ContentData } from '../types';

interface HeroProps {
  content: ContentData;
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section className="relative overflow-hidden py-20 px-4 text-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-block mb-4 px-3 py-1 bg-emerald-900/30 border border-emerald-500/30 rounded-full text-emerald-400 text-xs md:text-sm font-semibold uppercase tracking-wider">
          Premium Domain Portfolio
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          {content.headline}
        </h1>
        <p className="text-lg md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          {content.subheadline}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#pricing" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-8 rounded-lg shadow-lg shadow-emerald-900/50 transition-all transform hover:scale-105 w-full sm:w-auto text-lg">
            {content.ctaButton}
          </a>
          <a href="mailto:contact@aicamerastore.com" className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-medium py-4 px-8 rounded-lg transition-all w-full sm:w-auto">
            {content.contact}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;