import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ 
  title, 
  children, 
  initiallyExpanded = false 
}) => {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<string | number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(isExpanded ? contentRef.current.scrollHeight : 0);
    }
  }, [isExpanded, children]);

  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-8 transition-all duration-300 hover:shadow-md">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors group"
      >
        <h2 className="text-2xl font-black text-slate-900 m-0 group-hover:text-primary transition-colors">
          {title}
        </h2>
        <div className={`p-2 rounded-full bg-slate-100 group-hover:bg-primary/10 transition-colors ${isExpanded ? 'rotate-180' : ''}`}>
          <ChevronDown className={`w-6 h-6 text-slate-500 group-hover:text-primary transition-transform duration-300`} />
        </div>
      </button>
      
      <div
        style={{ height: isExpanded ? 'auto' : 0 }}
        className={`transition-all duration-500 ease-in-out overflow-hidden`}
      >
        <div ref={contentRef} className="px-8 pb-10 pt-2 prose prose-slate prose-lg max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
};

export default CollapsibleSection;
