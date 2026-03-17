import React from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2, Sparkles } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[250] flex justify-end">
      {/* Dynamic Overlay */}
      <div 
        className="absolute inset-0 bg-primary/80 backdrop-blur-xl transition-opacity duration-700 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Sidebar - Elite Panel */}
      <div className="relative w-full max-w-xl bg-surface border-l border-white/5 h-screen shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col animate-cinematic-reveal overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        {/* Header */}
        <div className="relative p-10 border-b border-white/5 flex justify-between items-center bg-surface/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-5">
            <div className="bg-accent text-primary p-3.5 rounded-2xl shadow-gold-glow">
                <ShoppingBag size={24} strokeWidth={2.5} />
            </div>
            <div>
                <h2 className="text-3xl font-luxury font-bold text-white tracking-tight">Your Order</h2>
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                        {cartItems.length} {cartItems.length === 1 ? 'Masterpiece' : 'Pieces'} Selected
                    </p>
                </div>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-4 hover:bg-white/5 text-slate-400 hover:text-white rounded-2xl transition-all group border border-transparent hover:border-white/10"
          >
            <X size={24} className="group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>

        {/* Content - Gourmet List */}
        <div className="relative z-10 flex-grow overflow-y-auto p-10 space-y-10 no-scrollbar">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-cinematic-reveal">
              <div className="w-40 h-40 bg-white/5 rounded-full flex items-center justify-center text-slate-800 border border-white/5 relative">
                <div className="absolute inset-0 rounded-full border border-white/5 animate-ping opacity-20"></div>
                <ShoppingBag size={80} strokeWidth={1} />
              </div>
              <div className="space-y-3">
                <p className="text-2xl font-luxury text-white tracking-wide">The collection is empty</p>
                <p className="text-slate-500 font-light max-w-[250px] mx-auto italic">"A curated palate begins with a single selection."</p>
              </div>
              <button 
                onClick={onClose}
                className="text-accent font-bold uppercase tracking-widest text-xs hover:text-white transition-colors"
              >
                Continue Exploration
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div key={item._id} className="flex gap-6 items-center animate-cinematic-reveal group" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="relative w-28 h-28 shrink-0 rounded-[1.5rem] overflow-hidden shadow-2xl border border-white/5 group-hover:border-accent/30 transition-colors">
                    <img 
                      src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-40 group-hover:opacity-20 transition-opacity"></div>
                </div>
                
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-luxury font-bold text-white text-xl tracking-tight leading-tight group-hover:text-accent transition-colors">{item.name}</h4>
                    <button 
                      onClick={() => onUpdateQuantity(item._id, -item.quantity)}
                      className="p-1 text-slate-600 hover:text-red-500 transition-colors ml-4"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <p className="text-accent font-bold text-lg leading-none">${(item.price * item.quantity).toFixed(2)}</p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center bg-white/5 rounded-xl px-1.5 py-1.5 border border-white/5">
                        <button 
                            onClick={() => onUpdateQuantity(item._id, -1)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-all text-slate-400 hover:text-white"
                        >
                            <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-white text-sm">{item.quantity}</span>
                        <button 
                            onClick={() => onUpdateQuantity(item._id, 1)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-all text-slate-400 hover:text-white"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer - Checkout Experience */}
        {cartItems.length > 0 && (
          <div className="relative z-10 p-10 bg-primary/50 backdrop-blur-2xl border-t border-white/5 space-y-8">
            <div className="space-y-4">
                <div className="flex justify-between items-center text-slate-400 text-sm font-medium tracking-wide">
                  <span>Subtotal</span>
                  <span className="text-white">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 text-sm font-medium tracking-wide">
                  <span>Executive Service</span>
                  <span className="text-accent uppercase text-[9px] font-bold tracking-widest px-2 py-1 bg-accent/10 rounded-lg border border-accent/20">Complimentary</span>
                </div>
                <div className="flex justify-between items-center pt-6 border-t border-white/10">
                  <div className="space-y-1">
                    <span className="font-luxury font-bold text-slate-500 text-xs uppercase tracking-widest">Total Investment</span>
                    <div className="text-4xl font-luxury font-bold text-white tracking-tighter">${total.toFixed(2)}</div>
                  </div>
                  <div className="bg-accent/5 p-4 rounded-2xl border border-accent/10">
                    <Sparkles size={24} className="text-accent animate-pulse" />
                  </div>
                </div>
            </div>
            
            <button className="w-full btn-luxury group py-6 text-[11px] h-20">
              Confirm & Savor Experience
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
