import React from 'react';
import { ContentData } from '../types';

interface ValuePropsProps {
  content: ContentData;
}

const ValueProps: React.FC<ValuePropsProps> = ({ content }) => {
  return (
    <section className="py-20 px-4 bg-slate-900">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        
        {/* Card 1 */}
        <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-emerald-500/40 transition-all hover:-translate-y-1">
          <div className="w-14 h-14 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6 text-emerald-400 text-2xl">
            <i className="fa-solid fa-building-columns"></i>
          </div>
          <h3 className="text-xl font-bold text-white mb-4">{content.valueProps.prop1.title}</h3>
          <p className="text-slate-400 leading-relaxed">
            {content.valueProps.prop1.desc}
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-emerald-500/40 transition-all hover:-translate-y-1">
          <div className="w-14 h-14 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6 text-emerald-400 text-2xl">
            <i className="fa-solid fa-ban"></i>
          </div>
          <h3 className="text-xl font-bold text-white mb-4">{content.valueProps.prop2.title}</h3>
          <p className="text-slate-400 leading-relaxed">
            {content.valueProps.prop2.desc}
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-emerald-500/40 transition-all hover:-translate-y-1">
          <div className="w-14 h-14 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6 text-emerald-400 text-2xl">
            <i className="fa-solid fa-magnifying-glass-chart"></i>
          </div>
          <h3 className="text-xl font-bold text-white mb-4">{content.valueProps.prop3.title}</h3>
          <p className="text-slate-400 leading-relaxed">
            {content.valueProps.prop3.desc}
          </p>
        </div>

      </div>
    </section>
  );
};

export default ValueProps;