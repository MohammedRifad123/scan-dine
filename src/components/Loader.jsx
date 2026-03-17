import React from 'react';
import { Utensils } from 'lucide-react';

const Loader = ({ fullScreen = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center space-y-8 animate-fade-in">
      <div className="relative">
        {/* Decorative Rings */}
        <div className="absolute inset-0 border-2 border-accent/20 rounded-full scale-150 animate-ping opacity-20"></div>
        <div className="absolute inset-0 border-2 border-primary/20 rounded-full scale-[2] animate-ping opacity-10" style={{ animationDelay: '0.5s' }}></div>
        
        <div className="relative bg-white p-6 rounded-[2rem] shadow-premium border border-slate-100 animate-float">
            <Utensils className="text-accent" size={48} />
        </div>
      </div>
      
      <div className="text-center space-y-2">
        <h4 className="text-2xl font-poppins font-bold text-primary tracking-tight">SmartMenu</h4>
        <p className="font-inter italic text-text-secondary animate-pulse">Experience culinary excellence...</p>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-[300] flex items-center justify-center">
        {content}
      </div>
    );
  }

  return <div className="py-40">{content}</div>;
};

export default Loader;
