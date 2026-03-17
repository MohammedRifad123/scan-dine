import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, QrCode, LayoutDashboard, ShoppingCart, User, Search } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Menu', path: '/menu', icon: null },
    { name: 'Scan', path: '/scan', icon: <QrCode size={16} /> },
    { name: 'Admin', path: '/admin', icon: <LayoutDashboard size={16} /> },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] w-[95%] max-w-7xl transition-all duration-500">
      <div className="glass-panel px-8 py-5 rounded-[2.5rem] flex justify-between items-center shadow-2xl border border-white/10">
        {/* Elite Branding */}
        <Link to="/" className="flex items-center gap-4 group">
          <div className="relative w-12 h-12 bg-accent text-primary flex items-center justify-center rounded-2xl shadow-gold-glow group-hover:rotate-[10deg] transition-transform duration-500">
            <Utensils size={24} strokeWidth={2.5} />
            <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-pulse-soft"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-luxury font-bold tracking-tight text-white leading-tight">
              Eatmosphere
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
              By Smokin Burg
            </span>
          </div>
        </Link>
        
        {/* Curated Navigation */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={cn(
                "font-bold text-[11px] uppercase tracking-[0.2em] transition-all duration-500 flex items-center gap-2 relative py-2 group",
                location.pathname === link.path 
                  ? "text-accent" 
                  : "text-slate-400 hover:text-white"
              )}
            >
              {link.icon && <span className="opacity-50 group-hover:opacity-100 transition-opacity">{link.icon}</span>}
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-500 rounded-full",
                location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              )}></span>
            </Link>
          ))}
        </div>

        {/* Executive Actions */}
        <div className="flex items-center gap-6">
          <button className="hidden sm:flex p-3 text-slate-400 hover:text-accent transition-colors">
             <Search size={20} strokeWidth={1.5} />
          </button>
          
          <button className="relative p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all duration-500 group border border-white/5">
            <ShoppingCart size={20} className="text-white group-hover:scale-110 transition-transform" strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-accent text-primary text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-[#020617] shadow-lg">
              0
            </span>
          </button>

          <button className="hidden lg:flex btn-luxury py-3 px-8 text-[10px]">
            Reservation
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;