import React from 'react';
import { ContentData } from '../types';

interface PricingProps {
  content: ContentData;
}

const Pricing: React.FC<PricingProps> = ({ content }) => {
  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-4xl mx-auto bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl border border-slate-700 p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
        
        {/* Decor */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>

        <h2 className="text-3xl font-bold text-white mb-2">{content.brandName}</h2>
        <div className="text-slate-400 mb-8">Package of 8 Domains</div>

        <div className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">
          $3,200 <span className="text-2xl text-slate-500 font-normal">USD</span>
        </div>

        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <a 
            href="mailto:buy@aicamerastore.com?subject=Purchase%20Inquiry%20for%20AiCameraStore.com" 
            className="block w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg shadow-emerald-900/50 transition-colors text-lg"
          >
            {content.ctaButton}
          </a>
          
          <div className="flex justify-center gap-6 mt-6 text-slate-400">
             <div className="flex items-center gap-2">
                <i className="fa-brands fa-weixin text-2xl text-green-500"></i>
                <span>WeChat ID: Seller123</span>
             </div>
             <div className="flex items-center gap-2">
                <i className="fa-brands fa-whatsapp text-2xl text-green-500"></i>
                <span>WhatsApp</span>
             </div>
          </div>
        </div>
        
        <p className="mt-8 text-sm text-slate-500">
          Secure transactions via Escrow.com or Dan.com supported.
        </p>
      </div>
    </section>
  );
};

export default Pricing;