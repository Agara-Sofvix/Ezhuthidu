import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SeoModal from './SeoModal';

interface SeoCardProps {
  title: string;
  image: string;
  children: React.ReactNode;
}

const SeoCard: React.FC<SeoCardProps> = ({ 
  title, 
  image, 
  children
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div 
        className="group bg-cream-light rounded-[2.5rem] shadow-sm border border-slate-200/50 overflow-hidden transition-all duration-500 flex flex-col h-full hover:shadow-xl hover:-translate-y-2 cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Header Image Section */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
            <span className="text-white font-bold flex items-center gap-2">
              Read Section <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 flex-grow flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-slate-900 m-0 group-hover:text-primary transition-colors">
              {title}
            </h2>
            <div className="p-2 rounded-full bg-slate-50 group-hover:bg-primary/10 transition-colors">
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-all" />
            </div>
          </div>

          <p className="text-slate-500 line-clamp-2 text-base mb-0">
            Learn more about {title.toLowerCase()} and how it impacts your Tamil typing journey.
          </p>
        </div>
      </div>

      {/* SEO Modal Popup */}
      <SeoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
      >
        {children}
      </SeoModal>
    </>
  );
};

export default SeoCard;
