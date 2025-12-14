import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import ValueProps from './components/ValueProps';
import Pricing from './components/Pricing';
import { CONTENT, DOMAINS } from './constants';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('cn');
  const content = CONTENT[lang];

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar lang={lang} setLang={setLang} brandName={content.brandName} />
      <main>
        <Hero content={content} />
        <Portfolio content={content} domains={DOMAINS} />
        <ValueProps content={content} />
        <Pricing content={content} />
      </main>
      <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-800">
        &copy; {new Date().getFullYear()} AiCameraStore.com Group. All Rights Reserved.
      </footer>
    </div>
  );
};

export default App;