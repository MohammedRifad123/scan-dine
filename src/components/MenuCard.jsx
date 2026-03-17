import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';

const MenuCard = ({ item, onAddToCart }) => {
  // ✅ Safe image handling
  const imageSrc = item?.image
    ? item.image.startsWith('http')
      ? item.image
      : `http://localhost:5000${item.image}`
    : 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <div className="luxury-card group p-0 overflow-hidden flex flex-col">
      
      {/* Image Section */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={imageSrc}
          alt={item?.name || "Menu Item"}
          className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700"></div>

        {/* Category */}
        <div className="absolute top-6 left-6">
          <span className="bg-white/5 backdrop-blur-md px-5 py-2 rounded-full text-[9px] font-bold uppercase tracking-[0.3em] text-accent border border-white/10 shadow-glass">
            {item?.category || "general"}
          </span>
        </div>

        {/* Favorite Button */}
        <button className="absolute top-6 right-6 p-3 rounded-full bg-white/5 backdrop-blur-md text-white/40 hover:text-accent transition-all duration-300 border border-white/10 opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-0">
          <Heart size={18} />
        </button>
      </div>

      {/* Details */}
      <div className="p-10 space-y-6 flex flex-col flex-grow relative">
        <div className="flex-grow space-y-3">
          <div className="flex justify-between items-start gap-4">
            
            {/* Name */}
            <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-accent-soft transition-colors duration-500">
              {item?.name || "Unnamed Item"}
            </h3>

            {/* Price (FIXED) */}
            <span className="text-xl text-accent font-bold">
              ₹{item?.price ? Number(item.price).toFixed(2) : "0.00"}
            </span>
          </div>

          {/* Description */}
          <p className="text-slate-400 text-[14px] leading-relaxed line-clamp-2 font-light italic">
            {item?.description || "No description available"}
          </p>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-white/5 flex items-center justify-between gap-4">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
            Fresh & Quality
          </div>

          <button
            onClick={() => onAddToCart && onAddToCart(item)}
            className="btn-luxury px-6 py-3 text-[10px] shadow-sm transform hover:scale-[1.05] flex items-center gap-2"
          >
            <ShoppingBag size={14} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;