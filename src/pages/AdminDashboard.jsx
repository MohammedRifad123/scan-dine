import React, { useState, useEffect } from 'react';
import { getMenu, createMenuItem, updateMenuItem, deleteMenuItem } from '../services/api';
import { Plus, Edit2, Trash2, X, Image as ImageIcon, Search, LayoutGrid, List, ChevronRight, Sparkles, CheckCircle2, TrendingUp, Users, DollarSign, QrCode as QrIcon } from 'lucide-react';
import Loader from '../components/Loader';
import QrStudio from '../components/QrStudio';

const AdminDashboard = () => {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('table');
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'qr'
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Starters',
    image: null
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await getMenu();
      setItems(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching items:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      if (editingItem) {
        await updateMenuItem(editingItem._id, data);
      } else {
        await createMenuItem(data);
      }
      fetchItems();
      closeModal();
    } catch (error) {
      alert('Error saving menu item: ' + error.message);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: null
    });
    const imageBase = item.image.startsWith('http') ? '' : 'http://localhost:5000';
    setPreview(`${imageBase}${item.image}`);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteMenuItem(id);
        fetchItems();
      } catch (error) {
        alert('Error deleting item');
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ name: '', description: '', price: '', category: 'Starters', image: null });
    setPreview(null);
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="animate-cinematic-reveal pb-40 noise-bg min-h-screen">
      {/* Dashboard Executive Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-10 glass-panel p-12 rounded-[4rem] shadow-glass border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="space-y-4 relative z-10">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-accent text-primary text-[9px] font-black uppercase tracking-[0.4em] rounded-full shadow-gold-glow">
                <Sparkles size={12} />
                Management Elite
            </div>
            <h1 className="text-5xl md:text-7xl font-luxury font-bold text-white tracking-tight">Admin <span className="text-accent italic">Console</span></h1>
            <p className="text-slate-400 font-light text-lg">Curate your culinary offerings and optimize guest experiences.</p>
        </div>
        
         <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto relative z-10">
            {/* Tab Selection */}
            <div className="flex bg-white/5 p-1.5 rounded-[2rem] border border-white/5">
                <button 
                    onClick={() => setActiveTab('menu')}
                    className={`px-8 py-4 rounded-[1.5rem] transition-all flex items-center gap-3 ${activeTab === 'menu' ? 'bg-white/10 text-white shadow-glass' : 'text-slate-500 hover:text-white'}`}
                >
                    <LayoutGrid size={18} strokeWidth={2} />
                    <span className="text-[10px] uppercase tracking-widest font-black">Menu Manager</span>
                </button>
                <button 
                    onClick={() => setActiveTab('qr')}
                    className={`px-8 py-4 rounded-[1.5rem] transition-all flex items-center gap-3 ${activeTab === 'qr' ? 'bg-accent text-primary shadow-gold-glow' : 'text-slate-500 hover:text-white'}`}
                >
                    <QrIcon size={18} strokeWidth={2.5} />
                    <span className="text-[10px] uppercase tracking-widest font-black">Elite QR Studio</span>
                </button>
            </div>

            {activeTab === 'menu' && (
                <>
                    <div className="flex bg-white/5 p-1.5 rounded-[2rem] border border-white/5">
                        <button 
                            onClick={() => setViewMode('table')}
                            className={`p-4 rounded-[1.5rem] transition-all flex items-center gap-2 ${viewMode === 'table' ? 'bg-accent text-primary shadow-gold-glow' : 'text-slate-500 hover:text-white'}`}
                        >
                            <List size={18} strokeWidth={2.5} />
                            <span className="text-[10px] uppercase tracking-widest font-black">Table</span>
                        </button>
                        <button 
                            onClick={() => setViewMode('grid')}
                            className={`p-4 rounded-[1.5rem] transition-all flex items-center gap-2 ${viewMode === 'grid' ? 'bg-accent text-primary shadow-gold-glow' : 'text-slate-500 hover:text-white'}`}
                        >
                            <LayoutGrid size={18} strokeWidth={2.5} />
                            <span className="text-[10px] uppercase tracking-widest font-black">Grid</span>
                        </button>
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="btn-luxury w-full sm:w-auto h-16 px-10"
                    >
                        <Plus size={20} strokeWidth={3} />
                        Craft New Dish
                    </button>
                </>
            )}
        </div>
      </div>

      {/* Stats - Executive Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
                { label: 'Curated Dishes', value: items.length, icon: <LayoutGrid className="text-accent" />, color: 'bg-accent/10' },
                { label: 'Active Categories', value: 6, icon: <TrendingUp className="text-blue-400" />, color: 'bg-blue-400/10' },
                { label: 'Guest Traction', value: 'High', icon: <Users className="text-purple-400" />, color: 'bg-purple-400/10' },
                { label: 'Avg Collection', value: `$${(items.reduce((s, i) => s + i.price, 0) / (items.length || 1)).toFixed(2)}`, icon: <DollarSign className="text-green-400" />, color: 'bg-green-400/10' },
            ].map((stat, i) => (
                <div key={i} className="luxury-card p-10 flex flex-col justify-between group h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors" />
                    <div className={`${stat.color} w-14 h-14 flex items-center justify-center rounded-2xl mb-6 relative z-10`}>
                        {React.cloneElement(stat.icon, { size: 24, strokeWidth: 2 })}
                    </div>
                    <div className="relative z-10">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">{stat.label}</p>
                        <p className="text-4xl font-luxury font-bold text-white tracking-tighter">{stat.value}</p>
                    </div>
                </div>
            ))}
      </div>

      {/* Main Content Area */}
      {activeTab === 'menu' ? (
        viewMode === 'table' ? (
            <div className="glass-panel overflow-hidden rounded-[3rem] border-white/5 shadow-glass">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-white/5">
                    <tr>
                    <th className="px-10 py-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Masterpiece Details</th>
                    <th className="px-10 py-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Category</th>
                    <th className="px-10 py-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Valuation</th>
                    <th className="px-10 py-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {items.map((item, idx) => (
                    <tr key={item._id} className="hover:bg-white/5 transition-all group animate-cinematic-reveal" style={{ animationDelay: `${idx * 0.05}s` }}>
                        <td className="px-10 py-8">
                        <div className="flex items-center gap-8">
                            <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-2xl shrink-0 border border-white/5 group-hover:border-accent/30 transition-colors">
                            <img 
                                src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} 
                                alt={item.name} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                            />
                            </div>
                            <div className="space-y-1">
                            <p className="font-luxury font-bold text-white text-2xl tracking-tight leading-none mb-1 group-hover:text-accent transition-colors">{item.name}</p>
                            <p className="text-sm text-slate-500 font-light line-clamp-1 italic max-w-xs">{item.description}</p>
                            </div>
                        </div>
                        </td>
                        <td className="px-10 py-8">
                        <span className="px-5 py-2 bg-white/5 text-accent rounded-full text-[9px] font-black uppercase tracking-[0.2em] border border-white/10 shadow-glass">
                            {item.category}
                        </span>
                        </td>
                        <td className="px-10 py-8 font-luxury font-bold text-white text-2xl tracking-tighter">${item.price.toFixed(2)}</td>
                        <td className="px-10 py-8 text-right">
                        <div className="flex justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                            <button 
                            onClick={() => handleEdit(item)}
                            className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-accent hover:border-accent shadow-glass transition-all"
                            >
                            <Edit2 size={18} strokeWidth={2.5} />
                            </button>
                            <button 
                            onClick={() => handleDelete(item._id)}
                            className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-red-500 hover:border-red-500/30 shadow-glass transition-all"
                            >
                            <Trash2 size={18} strokeWidth={2.5} />
                            </button>
                        </div>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {items.map((item, idx) => (
                    <div key={item._id} className="luxury-card p-0 flex flex-col group overflow-hidden animate-cinematic-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                        <div className="h-64 overflow-hidden relative">
                            <img 
                            src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} 
                            alt={item.name} 
                            className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
                            <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-0 transition-all duration-500">
                                <button onClick={() => handleEdit(item)} className="p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white hover:text-accent shadow-glass"><Edit2 size={16} /></button>
                                <button onClick={() => handleDelete(item._id)} className="p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white hover:text-red-500 shadow-glass"><Trash2 size={16} /></button>
                            </div>
                            <div className="absolute bottom-6 left-6">
                                <span className="bg-accent/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-primary border border-white/20">
                                    {item.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-10 space-y-4">
                            <h4 className="text-3xl font-luxury font-bold text-white tracking-tight leading-tight group-hover:text-accent transition-colors">{item.name}</h4>
                            <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                <p className="text-2xl font-luxury font-bold text-accent">${item.price.toFixed(2)}</p>
                                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Standard Value</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )
      ) : (
        <QrStudio />
      )}

      {/* Elite Executive Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 sm:p-10">
          <div className="absolute inset-0 bg-primary/90 backdrop-blur-2xl animate-fade-in" onClick={closeModal} />
          
          <div className="relative glass-panel w-full max-w-6xl rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row animate-cinematic-reveal border-white/5">
            <button 
              onClick={closeModal}
              className="absolute top-8 right-8 p-4 bg-white/5 text-slate-400 hover:text-white rounded-3xl transition-all z-20 border border-transparent hover:border-white/10"
            >
              <X size={24} />
            </button>

            {/* Left side: Artistic Presentation */}
            <div className="w-full md:w-[45%] bg-white/5 p-16 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-white/5 relative">
              <div className="absolute top-20 left-20 w-40 h-40 bg-accent/5 blur-[80px] rounded-full animate-soft-float" />
              
              <div className="text-center mb-12 relative z-10">
                <h3 className="text-4xl font-luxury font-bold text-white mb-4 tracking-tight">Visual Identity</h3>
                <p className="text-slate-500 font-light italic">"A dish is first tasted with the eyes."</p>
              </div>
              
              {preview ? (
                <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden shadow-gold-glow group border-4 border-white/5">
                  <img src={preview} alt="Preview" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <label className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 text-white backdrop-blur-md">
                    <Sparkles size={48} className="mb-4 text-accent animate-pulse" />
                    <span className="font-black text-[10px] uppercase tracking-[0.4em]">Replace Masterpiece</span>
                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                  </label>
                </div>
              ) : (
                <label className="w-full aspect-square border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all text-slate-300 group relative">
                  <div className="w-28 h-28 bg-white/5 rounded-full flex items-center justify-center shadow-glass mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 border border-white/5">
                    <ImageIcon size={48} strokeWidth={1} className="text-slate-500 group-hover:text-accent transition-colors" />
                  </div>
                  <span className="font-black text-[10px] uppercase tracking-[0.4em] text-slate-500 group-hover:text-white">Curated Dish Image</span>
                  <p className="text-[9px] mt-2 uppercase tracking-widest text-slate-700">PNG, JPG or WEBP (Standard Resolution)</p>
                  <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                </label>
              )}
            </div>

            {/* Right side: Curated Details Form */}
            <form onSubmit={handleSubmit} className="w-full md:w-[55%] p-16 sm:p-20 space-y-10 max-h-[90vh] overflow-y-auto no-scrollbar relative">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-accent text-[9px] font-black uppercase tracking-[0.4em]">
                    <span className="w-8 h-[1px] bg-accent/30"></span>
                    Culinary Entry
                </div>
                <h2 className="text-5xl font-luxury font-bold text-white tracking-tight leading-tight">
                    {editingItem ? <>Edit Culinary <br/> Masterpiece</> : <>Craft New <br/> Taste Experience</>}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 gap-8 pt-4">
                <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Title of the Dish</label>
                    <input 
                    name="name" value={formData.name} onChange={handleInputChange} required
                    placeholder="e.g. Vintage Gold Sliders"
                    className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-accent/40 focus:ring-4 focus:ring-accent/5 outline-none font-luxury text-xl text-white transition-all placeholder:text-slate-700" 
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Investment Valuation ($)</label>
                        <input 
                        name="price" type="number" step="0.01" value={formData.price} onChange={handleInputChange} required
                        placeholder="0.00"
                        className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-accent/40 focus:ring-4 focus:ring-accent/5 outline-none font-luxury text-xl text-accent transition-all placeholder:text-slate-700 font-bold" 
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Menu Collection</label>
                        <select 
                        name="category" value={formData.category} onChange={handleInputChange}
                        className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-accent/40 focus:ring-4 focus:ring-accent/5 outline-none font-black text-[10px] uppercase tracking-widest text-white transition-all appearance-none cursor-pointer"
                        >
                        <option className="bg-primary text-white">Starters</option>
                        <option className="bg-primary text-white">Pasta</option>
                        <option className="bg-primary text-white">Pizza</option>
                        <option className="bg-primary text-white">Main Course</option>
                        <option className="bg-primary text-white">Drinks</option>
                        <option className="bg-primary text-white">Desserts</option>
                        </select>
                    </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Narrative Description</label>
                <textarea 
                  name="description" value={formData.description} onChange={handleInputChange} required rows="4"
                  placeholder="Describe the texture, origin, and culinary inspiration..."
                  className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-accent/40 focus:ring-4 focus:ring-accent/5 outline-none font-light italic text-slate-300 transition-all resize-none placeholder:text-slate-700 leading-relaxed" 
                />
              </div>

              <button type="submit" className="w-full btn-luxury group h-24 text-[11px]">
                {editingItem ? 'Publish Refined Changes' : 'Approve & Add to Collection'}
                <Sparkles size={18} className="translate-x-2 group-hover:translate-x-0 transition-transform duration-500" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


export default AdminDashboard;
