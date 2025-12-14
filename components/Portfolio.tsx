import React from 'react';
import { ContentData, DomainItem } from '../types';

interface PortfolioProps {
  content: ContentData;
  domains: DomainItem[];
}

const Portfolio: React.FC<PortfolioProps> = ({ content, domains }) => {
  const mainDomain = domains.find(d => d.isMain);
  const defensiveDomains = domains.filter(d => !d.isMain);

  return (
    <section className="py-16 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          <span className="border-b-4 border-emerald-600 pb-2">{content.section1Title}</span>
        </h2>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Main Domain Card */}
          <div className="md:col-span-2 flex flex-col">
             <h3 className="text-emerald-400 font-bold uppercase tracking-wider text-sm mb-4 flex items-center">
                <i className="fa-solid fa-star mr-2"></i> {content.mainAssetLabel}
             </h3>
             <div className="flex-1 bg-gradient-to-br from-emerald-900/40 to-slate-900 border border-emerald-500/50 rounded-xl p-8 flex flex-col justify-center items-center text-center shadow-xl shadow-emerald-900/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <i className="fa-solid fa-crown text-6xl text-emerald-400"></i>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-2 break-all">
                    {mainDomain?.name}
                </div>
                <div className="text-emerald-400 text-sm font-mono mt-2 bg-emerald-950/50 px-2 py-1 rounded">
                    Global Brand
                </div>
             </div>
          </div>

          {/* Defensive List */}
          <div className="md:col-span-3">
            <h3 className="text-slate-400 font-bold uppercase tracking-wider text-sm mb-4 flex items-center">
                <i className="fa-solid fa-shield-halved mr-2"></i> {content.defensiveAssetsLabel}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {defensiveDomains.map((domain, index) => (
                    <div key={index} className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center hover:border-emerald-500/30 transition-colors">
                        <i className="fa-solid fa-check-circle text-emerald-600 mr-3"></i>
                        <span className="text-slate-200 font-medium">{domain.name}</span>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;