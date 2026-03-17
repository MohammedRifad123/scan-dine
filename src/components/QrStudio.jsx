import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Sparkles, QrCode, Smartphone, MapPin, Share2 } from 'lucide-react';

const QrStudio = () => {
  const [tableNumber, setTableNumber] = useState('1');
  const [qrColor, setQrColor] = useState('#D4AF37'); // Gold
  const qrRef = useRef();

  const menuUrl = `${window.location.origin}/menu?table=${tableNumber}`;

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `Eatmosphere_Table_${tableNumber}_QR.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="animate-cinematic-reveal space-y-10">
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Designer Controls */}
        <div className="luxury-card p-12 space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-accent text-[9px] font-black uppercase tracking-[0.4em]">
                <span className="w-8 h-[1px] bg-accent/30"></span>
                QR Configuration
            </div>
            <h2 className="text-4xl font-luxury font-bold text-white tracking-tight">Design Table <span className="text-accent italic">Markers</span></h2>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Table Number</label>
              <input 
                type="text" 
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="e.g. 5"
                className="w-full px-8 py-5 rounded-3xl bg-white/5 border border-white/10 focus:border-accent/40 focus:ring-4 focus:ring-accent/5 outline-none font-luxury text-2xl text-white transition-all"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Signature Tint</label>
              <div className="flex gap-4">
                {['#D4AF37', '#FDFCF0', '#94a3b8', '#ffffff'].map(color => (
                  <button 
                    key={color}
                    onClick={() => setQrColor(color)}
                    className={`w-12 h-12 rounded-2xl border-2 transition-all ${qrColor === color ? 'border-accent scale-110 shadow-gold-glow' : 'border-transparent opacity-50'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="pt-6">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex items-start gap-4">
                <Share2 className="text-accent mt-1" size={18} />
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Digital Destination</p>
                  <p className="text-xs text-slate-400 font-mono break-all">{menuUrl}</p>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={downloadQR}
            className="w-full btn-luxury group py-6 h-20"
          >
            <Download size={20} strokeWidth={2.5} />
            Export High-Res Master
          </button>
        </div>

        {/* Live Preview */}
        <div className="luxury-card p-12 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          
          <div className="relative z-10 w-full max-w-sm aspect-[3/4] bg-surface rounded-[3rem] border border-white/10 shadow-glass overflow-hidden flex flex-col items-center p-10 space-y-8 animate-soft-float">
            {/* Branded Stand Preview */}
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-luxury font-bold text-white tracking-tight">Eatmosphere</h3>
              <div className="text-[9px] uppercase tracking-[0.3em] text-accent font-black">Smokin Burg</div>
            </div>

            <div className="bg-white p-6 rounded-[2.5rem] shadow-premium" ref={qrRef}>
              <QRCodeCanvas 
                value={menuUrl}
                size={200}
                level="H"
                fgColor={qrColor}
                bgColor="#ffffff"
                imageSettings={{
                  src: "/favicon.svg", // Using placeholder from index.html check
                  x: undefined,
                  y: undefined,
                  height: 40,
                  width: 40,
                  excavate: true,
                }}
              />
            </div>

            <div className="text-center space-y-4">
              <div className="text-4xl font-luxury font-bold text-white italic">Table {tableNumber}</div>
              <p className="text-xs text-slate-500 font-light max-w-xs leading-relaxed">
                Scan for our <br /> <span className="text-accent font-bold">Curated Collection</span>
              </p>
            </div>

            <div className="pt-4 flex items-center gap-3 text-slate-700">
                <Smartphone size={16} />
                <div className="w-1 h-1 bg-slate-800 rounded-full" />
                <QrCode size={16} />
            </div>
          </div>

          <div className="mt-8 text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] flex items-center gap-2">
            <Sparkles size={12} className="text-accent" />
            Live Render View
          </div>
        </div>
      </div>
    </div>
  );
};

export default QrStudio;
