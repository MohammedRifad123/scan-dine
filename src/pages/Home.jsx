import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, UtensilsCrossed, ChevronRight, Play, ShoppingBag, Sparkles, ShieldCheck, MapPin, ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';

const Home = () => {
  return (
    <div className="relative min-h-screen bg-primary overflow-hidden noise-bg">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary z-10" />
        <img 
          src="https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?auto=format&fit=crop&q=80&w=2400" 
          alt="Luxury Restaurant" 
          className="w-full h-full object-cover scale-110 animate-soft-float opacity-40"
        />
      </div>

      {/* Hero Content */}
      <section className="relative z-10 pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-6xl space-y-10">
          {/* Elite Badge */}
          <div className="animate-cinematic-reveal">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-xl text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
              <Sparkles size={14} className="animate-pulse" />
              A Curated Culinary Journey
            </div>
          </div>

          {/* Master Headline */}
          <div className="animate-cinematic-reveal" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-6xl md:text-[10rem] font-bold tracking-tighter leading-none mb-6">
              <span className="font-luxury italic text-white block">Savor the</span>
              <span className="text-gradient-gold font-luxury block mt-[-0.2em]">Atmosphere.</span>
            </h1>
          </div>

          {/* Curated Description */}
          <div className="animate-cinematic-reveal max-w-2xl mx-auto" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg md:text-2xl text-slate-400 font-light leading-relaxed mb-8">
              Experience the intersection of traditional grit and modern elegance. <br className="hidden md:block" />
              Crafted burgers, artisanal pizzas, and memories served since day one.
            </p>
            <div className="flex items-center justify-center gap-3 text-accent/60 font-medium tracking-widest uppercase text-[10px]">
              <MapPin size={14} strokeWidth={2.5} />
              <span>Kuttichira, Kozhikode</span>
            </div>
          </div>
          
          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8 animate-cinematic-reveal" style={{ animationDelay: '0.6s' }}>
            <Link to="/scan" className="btn-luxury group">
              <QrCode size={18} />
              Open Scanner
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/menu" className="btn-outline-luxury group">
              Explore Our Collection
              <UtensilsCrossed size={18} className="translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* Immersive Gallery Preview */}
      <section className="container mx-auto px-6 py-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="luxury-card h-[500px] flex flex-col justify-end relative overflow-hidden group col-span-1 lg:col-span-2">
            <img 
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1200" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-60 group-hover:scale-105 transition-all duration-[2s]" 
              alt="Signature Burger"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
            <div className="relative z-10 space-y-4">
              <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold">Chef's Special</span>
              <h2 className="text-4xl font-luxury text-white">The Signature Smokin' Burg</h2>
              <p className="text-slate-400 max-w-md font-light">A masterclass in flavor, texture, and visual artistry. Smoked to perfection with secret spices.</p>
              <Link to="/menu" className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest hover:underline pt-4">
                View Dish Details <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="luxury-card h-[500px] flex flex-col justify-end bg-accent/5 overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1200" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale scale-110 group-hover:grayscale-0 group-hover:opacity-50 group-hover:scale-100 transition-all duration-[2s]" 
              alt="Gourmet Pizza"
            />
            <div className="relative z-10 space-y-4">
              <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold">Artisanal Selection</span>
              <h2 className="text-4xl font-luxury text-white">Wood-Fired Perfection</h2>
              <p className="text-slate-400 font-light">Thin-crust masterpieces crafted with imported Italian flour and farm-fresh ingredients.</p>
              <Link to="/menu" className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest hover:underline pt-4">
                Explore Pizzas <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-surface/50 py-40 relative z-10">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-accent text-xs font-bold uppercase tracking-[0.4em]">Our Philosophy</span>
              <h2 className="text-5xl md:text-7xl font-luxury text-white leading-tight">Authenticity in <br /> Every Byte.</h2>
            </div>
            <p className="text-slate-400 text-xl font-light leading-relaxed italic border-l-2 border-accent/30 pl-8">
              "We don't just cook; we curate experiences. Every ingredient is chosen with intention, and every dish tells a story of passion and precision."
            </p>
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-2">
                <span className="text-4xl font-luxury text-accent block">30+</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Curated Dishes</span>
              </div>
              <div className="space-y-2">
                <span className="text-4xl font-luxury text-accent block">5 ★</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Guest Rating</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-accent/5 blur-[100px] rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[3rem] shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-1000" 
              alt="Chef working"
            />
          </div>
        </div>
      </section>

      {/* Footnote Branding */}
      <footer className="py-20 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-3xl font-luxury text-white">Eatmosphere</span>
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-bold mt-1">Smokin Burg Kozhikode</span>
          </div>
          
          <div className="flex gap-8">
            <Instagram size={20} className="text-slate-500 hover:text-accent cursor-pointer transition-colors" />
            <Facebook size={20} className="text-slate-500 hover:text-accent cursor-pointer transition-colors" />
            <Twitter size={20} className="text-slate-500 hover:text-accent cursor-pointer transition-colors" />
          </div>

          <p className="text-slate-600 text-[10px] uppercase tracking-widest font-bold">
            &copy; 2026 Crafted for Excellence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
