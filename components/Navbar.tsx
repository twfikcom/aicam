import React from 'react';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  brandName: string;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, brandName }) => {
  return (
    <nav className="w-full py-6 px-4 md:px-8 flex justify-between items-center max-w-7xl mx-auto">
      <div className="text-xl md:text-2xl font-bold tracking-tighter text-white">
        <i className="fa-solid fa-camera text-emerald-500 mr-2"></i>
        {brandName}
      </div>
      
      <div className="flex bg-slate-800 rounded-full p-1 border border-slate-700">
        <button
          onClick={() => setLang('cn')}
          className={`px-4 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
            lang === 'cn' 
              ? 'bg-emerald-600 text-white shadow-lg' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          🇨🇳 CN
        </button>
        <button
          onClick={() => setLang('en')}
          className={`px-4 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
            lang === 'en' 
              ? 'bg-emerald-600 text-white shadow-lg' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          🇺🇸 EN
        </button>
      </div>
    </nav>
  );
};

export default Navbar;