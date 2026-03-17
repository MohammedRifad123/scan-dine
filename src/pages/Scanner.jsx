import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrReader } from '@blackbox-vision/react-qr-reader';
import { QrCode, ArrowLeft, Camera, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

const Scanner = () => {
  const [data, setData] = useState('No result');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const navigate = useNavigate();

  const handleResult = (result, error) => {
    if (!!result && !isAuthenticating) {
      const scannedText = result?.text;
      setData(scannedText);
      
      // Check if it's a valid menu link or table link
      if (scannedText.toLowerCase().includes('menu')) {
        setIsAuthenticating(true);
        
        // Premium Delay for "Authenticating" feel
        setTimeout(() => {
          // Extract table number if present in URL
          const urlObj = new URL(scannedText.startsWith('http') ? scannedText : `http://localhost/${scannedText}`);
          const table = urlObj.searchParams.get('table');
          
          if (table) {
            navigate(`/menu?table=${table}`);
          } else {
            navigate('/menu');
          }
        }, 1500);
      }
    }
  };

  return (
    <div className="min-h-screen noise-bg flex flex-col justify-center py-20 px-6 animate-cinematic-reveal relative">
      {/* Cinematic Background Decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full animate-hud-pulse"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="text-center mb-16 space-y-6">
            <button 
                onClick={() => navigate(-1)}
                className="group inline-flex items-center gap-3 text-slate-500 hover:text-accent transition-all mb-4"
            >
                <div className="p-3 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md group-hover:border-accent/30 group-hover:bg-accent/5 transition-all">
                    <ArrowLeft size={18} />
                </div>
                <span className="font-bold text-[10px] uppercase tracking-[0.3em]">Return to Gallery</span>
            </button>
            
            <div className="animate-cinematic-reveal">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-xl text-accent text-[9px] font-bold uppercase tracking-[0.4em] mb-4">
                    <Sparkles size={12} className="animate-pulse" />
                    LENS v4.0.2
                </div>
            </div>

            <h1 className="text-5xl md:text-8xl font-luxury font-bold text-white tracking-tight leading-tight">
                Elite <span className="text-accent italic">Scanner</span>
            </h1>
            <p className="text-slate-400 text-lg font-light max-w-sm mx-auto italic">
                {isAuthenticating ? "Decrypting credentials..." : "Align the digital key within the high-tech viewfinder."}
            </p>
        </div>

        <div className="relative group max-w-2xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Technical Info */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-8">
                <div className="space-y-2">
                    <div className="text-[10px] text-accent font-bold uppercase tracking-widest">System Status</div>
                    <div className="text-white font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Fully Operational
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Encryption</div>
                    <div className="text-white font-medium">AES-256 GCM</div>
                </div>
                <div className="space-y-2">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Network</div>
                    <div className="text-white font-medium">Stable Connection</div>
                </div>
            </div>

            {/* Main Scanner Viewport */}
            <div className="lg:col-span-6 relative">
                <div className="absolute inset-0 bg-accent/10 blur-[120px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-[2s]"></div>
                
                <div className={cn(
                    "relative glass-panel p-6 rounded-[3.5rem] shadow-glass border-white/10 aspect-square flex items-center justify-center overflow-hidden transition-all duration-700",
                    isAuthenticating && "border-accent/40 scale-[1.02] shadow-gold-glow"
                )}>
                    <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden bg-primary/40 group border border-white/10">

                        <QrReader
                            onResult={handleResult}
                            constraints={{ facingMode: 'environment' }}
                            className="w-full h-full object-cover scale-110 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                        />
                        
                        {/* Elite HUD Overlay */}
                        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                            {/* Scanning Grid (Lidar Effect) */}
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 animate-lidar"></div>
                            
                            {/* Square Frame */}
                            <div className="w-64 h-64 relative">
                                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent rounded-tl-[2rem] translate-x-[-8px] translate-y-[-8px] shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
                                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-accent rounded-tr-[2rem] translate-x-[8px] translate-y-[-8px] shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
                                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-accent rounded-bl-[2rem] translate-x-[-8px] translate-y-[8px] shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
                                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-accent rounded-br-[2rem] translate-x-[8px] translate-y-[8px] shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
                                
                                {/* Scanning Laser Line */}
                                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent animate-scan shadow-[0_0_20px_rgba(212,175,55,0.8)]"></div>
                            </div>

                            {/* Center Target */}
                            <div className="absolute w-8 h-8 flex items-center justify-center opacity-30">
                                <div className="w-1 h-1 bg-accent rounded-full"></div>
                                <div className="absolute w-full h-full border border-accent/40 rounded-full animate-ping"></div>
                            </div>
                            
                            {/* Status Pill */}
                            <div className={cn(
                                "absolute bottom-10 flex items-center gap-3 bg-primary/80 backdrop-blur-xl px-6 py-2.5 rounded-full text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border border-white/10",
                                isAuthenticating && "bg-accent/20 border-accent/40 text-accent"
                            )}>
                                <span className={cn("w-2 h-2 rounded-full bg-accent", isAuthenticating && "animate-ping")}></span>
                                {isAuthenticating ? "Accessing Collection" : "System Integrated"}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Technical Info */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-8 text-right">
                <div className="space-y-2">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Scan Resolution</div>
                    <div className="text-white font-medium">8K Neural-Enhanced</div>
                </div>
                <div className="space-y-2">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Frequency</div>
                    <div className="text-white font-medium">60.2 Hz</div>
                </div>
                <div className="space-y-10 pt-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
                        <div className="text-[9px] text-accent uppercase tracking-widest font-black mb-2">Live Logs</div>
                        <div className="text-[8px] text-slate-500 font-mono space-y-1">
                            <div>> INIT_LENS_DRIVERS</div>
                            <div>> CALIBRATING_VIEW</div>
                            <div>> WAITING_FOR_DATA</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="luxury-card p-10 flex flex-col items-center text-center space-y-5 group">
                    <div className="p-4 bg-accent/10 rounded-[1.5rem] text-accent">
                        <Zap size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h4 className="font-luxury font-bold text-white text-lg">Instant Sync</h4>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Real-time Catalog</p>
                    </div>
            </div>
            <div className="luxury-card p-8 flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-white/5 rounded-[1.5rem] text-slate-400">
                        <ShieldCheck size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h4 className="font-luxury font-bold text-white text-lg">Elite Secure</h4>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Encrypted Access</p>
                    </div>
            </div>
        </div>
        
        <button 
            onClick={() => navigate('/menu')}
            className="mt-16 w-full text-slate-500 hover:text-accent font-bold text-[10px] uppercase tracking-[0.3em] transition-all text-center group"
        >
            Having difficulty? <span className="text-accent underline decoration-accent/30 group-hover:decoration-accent transition-all">Browse collection manually</span>
        </button>
      </div>
    </div>
  );
};

export default Scanner;
