import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface SeoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const SeoModal: React.FC<SeoModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  children 
}) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-[#dfd3c3]/70 backdrop-blur-2xl w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-500 border border-white/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Content */}
        <div className="p-6 sm:p-8 md:p-12 overflow-y-auto custom-scrollbar flex-grow mt-12">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 w-10 h-10 rounded-full bg-slate-900/5 backdrop-blur-md flex items-center justify-center text-slate-500 hover:bg-header-brown hover:text-white transition-all shadow-sm border border-slate-900/5"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 tracking-tight">
            {title}
          </h2>
          <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed font-tamil">
            {children}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-slate-900/10 bg-slate-900/5 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-header-brown text-white font-black rounded-xl hover:shadow-lg hover:shadow-header-brown/20 transition-all uppercase tracking-widest text-xs"
          >
            Got it
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          .custom-scrollbar::-webkit-scrollbar { width: 6px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
        `
      }} />
    </div>
  );
};

export default SeoModal;
