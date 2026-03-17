import React, { useState, useEffect } from 'react';
import { getMenu } from '../services/api';
import MenuCard from '../components/MenuCard';
import CategoryFilter from '../components/CategoryFilter';
import Cart from '../components/Cart';
import { Search, SlidersHorizontal, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import Loader from '../components/Loader';

import { useNavigate, useSearchParams } from 'react-router-dom';

const Menu = () => {
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get('table');
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenu();
  }, []);

  useEffect(() => {
    let result = menuItems;
    if (activeCategory !== 'All') {
      result = result.filter(item => item.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredItems(result);
  }, [activeCategory, searchQuery, menuItems]);

  const fetchMenu = async () => {
    try {
      const { data } = await getMenu();
      setMenuItems(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching menu:', error);
      setLoading(false);
    }
  };

  const addToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(i => i._id === item._id);
      if (existing) {
        return prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item._id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  return (
    <div className="pb-32 animate-cinematic-reveal noise-bg min-h-screen">
      {/* Cinematic Header */}
      <header className="relative pt-48 pb-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 scale-110 blur-3xl">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full opacity-30 animate-soft-float"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary-light rounded-full opacity-20" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-xl text-accent text-[9px] font-bold uppercase tracking-[0.4em]">
              <Sparkles size={12} />
              The Art of Flavor
            </div>
            <h1 className="text-5xl md:text-8xl font-luxury font-bold text-white tracking-tight leading-tight">
              {tableNumber ? (<>Table <span className="text-accent">{tableNumber}</span> <br /></>) : 'Curated'} <span className="text-accent italic">{tableNumber ? 'Collection' : 'Selection'}</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto lg:leading-relaxed">
               Hand-crafted dishes inspired by global traditions and local ingredients. Prepared with precision, served with passion.
            </p>
        </div>
      </header>

      {/* Control Bar */}
      <div className="container mx-auto px-6 mb-16 relative z-10">
        <div className="glass-panel p-4 md:p-6 rounded-[3rem] flex flex-col lg:flex-row gap-6 items-center shadow-2xl">
            <div className="w-full lg:w-1/3 relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent transition-colors" size={20} strokeWidth={1.5} />
                <input
                    type="text"
                    placeholder="Search our collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-16 pr-8 py-5 rounded-[2rem] bg-white/5 border border-white/5 focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent/40 transition-all text-white font-medium placeholder:text-slate-500"
                />
            </div>
            <div className="w-full lg:w-2/3 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-10 pt-4 lg:pt-0">
                <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
            </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredItems.map((item, idx) => (
              <div key={item._id} className="animate-cinematic-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <MenuCard item={item} onAddToCart={addToCart} />
              </div>
            ))}
            {filteredItems.length === 0 && (
              <div className="col-span-full py-40 text-center space-y-8 animate-cinematic-reveal">
                 <div className="luxury-card w-24 h-24 rounded-full flex items-center justify-center mx-auto text-slate-700 bg-white/5 border-white/5">
                     <Search size={32} strokeWidth={1} />
                 </div>
                 <div className="space-y-3">
                      <p className="text-3xl font-luxury text-white">No items match your criteria</p>
                      <p className="text-slate-500 font-light">Try exploring other categories or refining your search.</p>
                 </div>
                 <button 
                  onClick={() => {setActiveCategory('All'); setSearchQuery('');}}
                  className="btn-outline-luxury mx-auto"
                 >
                   Clear All Filters
                 </button>
              </div>
            )}
          </div>
        )}
      </div>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
      />

      {/* Floating Executive Cart */}
      {cartItems.length > 0 && !isCartOpen && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-12 right-12 bg-accent text-primary p-6 rounded-[2.5rem] shadow-gold-glow z-50 hover:scale-[1.15] active:scale-95 transition-all duration-500 group border-4 border-[#020617]"
        >
          <ShoppingBag size={28} className="group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
          <span className="absolute -top-1 -right-1 bg-white text-primary text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black shadow-lg">
            {cartItems.reduce((s, i) => s + i.quantity, 0)}
          </span>
        </button>
      )}
    </div>
  );
};

export default Menu;
