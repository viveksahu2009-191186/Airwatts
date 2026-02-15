
import React, { useState } from 'react';
import { MENU_ITEMS, COLORS } from '../constants';
import { ViewType } from '../types';
import { Power, Radio, Menu, X, Maximize2, Minimize2, Share2 } from 'lucide-react';

interface LayoutProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, setView, children }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isImmersive, setIsImmersive] = useState(false);

  const showSidebar = isOpen && !isImmersive;

  return (
    <div className="flex min-h-screen relative overflow-hidden bg-gradient-to-b from-sky-100 via-white to-sky-50 text-slate-900">
      {/* Background Floating Advanced Unit */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Animated Clouds */}
        <div className="absolute top-[10%] left-[15%] w-64 h-32 bg-white/60 blur-3xl rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[40%] right-[10%] w-96 h-40 bg-white/40 blur-3xl rounded-full animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute bottom-[20%] left-[5%] w-80 h-32 bg-white/50 blur-3xl rounded-full animate-pulse" style={{ animationDuration: '10s' }} />

        {/* Advanced Multi-Modal Turbine Visual */}
        <div className="absolute top-[20%] right-[15%] animate-bounce" style={{ animationDuration: '8s' }}>
          <div className="relative w-80 h-80 opacity-25 transform -rotate-6">
            <svg viewBox="0 0 100 100" className="w-full h-full text-sky-900">
              {/* Mesh Link Lines */}
              <line x1="50" y1="40" x2="-120" y2="-40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" className="opacity-40" />
              <line x1="50" y1="40" x2="220" y2="120" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" className="opacity-40" />
              
              {/* Shroud / Envelope with Solar Pattern */}
              <circle cx="50" cy="40" r="38" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 2" />
              <path d="M50 2 A 38 38 0 0 1 50 78 A 38 38 0 0 1 50 2" fill="none" stroke="currentColor" strokeWidth="6" className="opacity-20" />
              
              {/* Solar Material Texture */}
              <defs>
                <pattern id="solarGrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-30" />
                </pattern>
                <pattern id="mofMesh" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                  <path d="M 4 0 L 0 0 0 4" fill="none" stroke="currentColor" strokeWidth="0.2" className="opacity-50" />
                  <circle cx="2" cy="2" r="0.5" fill="currentColor" className="opacity-20" />
                </pattern>
              </defs>
              <circle cx="50" cy="40" r="38" fill="url(#solarGrid)" className="opacity-10" />

              {/* Water Collector Funnel at Top */}
              <path d="M40 2 L60 2 L55 10 L45 10 Z" fill="currentColor" className="opacity-40" />
              
              {/* Conical Carbon Removal Filter (MOF) at Bottom */}
              <path d="M42 78 L58 78 L54 90 L46 90 Z" fill="url(#mofMesh)" className="opacity-60" />
              <path d="M42 78 L58 78 L54 90 L46 90 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-30" />

              {/* Swarm: Orbital Drone 1 (Slow Outer) */}
              <g className="animate-[spin_25s_linear_infinite]" style={{ transformOrigin: '50px 40px' }}>
                <g className="animate-drone-float">
                  <circle cx="5" cy="5" r="1.2" fill="currentColor" />
                  <circle cx="5" cy="5" r="0.4" fill="#ef4444" className="animate-led-red" />
                </g>
              </g>

              {/* Swarm: Orbital Drone 2 (Fast Inner) */}
              <g className="animate-[spin_12s_linear_infinite_reverse]" style={{ transformOrigin: '50px 40px' }}>
                <g className="animate-drone-float" style={{ animationDelay: '-1s' }}>
                  <circle cx="85" cy="15" r="1.2" fill="currentColor" />
                  <circle cx="85" cy="15" r="0.4" fill="#22c55e" className="animate-led-green" />
                </g>
              </g>

              {/* Swarm: Vertical Patrol Drone 3 */}
              <g className="animate-drone-float" style={{ animationDuration: '3s' }}>
                <circle cx="15" cy="65" r="1.2" fill="currentColor" />
                <circle cx="15" cy="65" r="0.4" fill="#ef4444" className="animate-led-red" />
              </g>

              {/* Swarm: Hovering Drone 4 */}
              <g className="animate-drone-float" style={{ animationDuration: '5s', animationDelay: '-2s' }}>
                <circle cx="80" cy="80" r="1.2" fill="currentColor" />
                <circle cx="80" cy="80" r="0.4" fill="#22c55e" className="animate-led-green" />
              </g>

              {/* Swarm: Near-Hub Drone 5 */}
              <g className="animate-[spin_8s_linear_infinite]" style={{ transformOrigin: '50px 40px' }}>
                <circle cx="58" cy="48" r="1" fill="currentColor" />
              </g>

              {/* Central Hub */}
              <circle cx="50" cy="40" r="4" fill="currentColor" />
              
              {/* Surveillance Cameras */}
              <circle cx="22" cy="32" r="1.5" fill="currentColor" />
              <circle cx="78" cy="32" r="1.5" fill="currentColor" />

              {/* Spinning Rotors */}
              <g className="animate-[spin_2s_linear_infinite]" style={{ transformOrigin: '50px 40px' }}>
                <path d="M50 40 L50 15" stroke="currentColor" strokeWidth="3" />
                <path d="M50 40 L75 55" stroke="currentColor" strokeWidth="3" />
                <path d="M50 40 L25 55" stroke="currentColor" strokeWidth="3" />
              </g>

              {/* Structural Support */}
              <path d="M50 90 L50 98 M45 98 L55 98" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M50 98 Q 30 160 10 220" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="3 3" />
            </svg>
          </div>
        </div>
      </div>

      <aside 
        className={`fixed left-0 top-0 h-full z-30 transition-all duration-500 ease-in-out transform ${
          showSidebar ? 'translate-x-0 w-64' : '-translate-x-full w-0'
        }`}
      >
        <div className="h-full bg-white/80 backdrop-blur-xl border-r border-sky-100 flex flex-col shadow-2xl">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/20">
                <Radio className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800">
                AIRWATT <span className="text-[10px] bg-slate-100 px-1 rounded">MESH</span>
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id as ViewType)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === item.id 
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                  : 'text-slate-500 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {item.icon}
                <span className="font-semibold">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-6 border-t border-sky-50">
            <div className="flex items-center gap-3 mb-4">
              <Share2 className="w-4 h-4 text-sky-400 animate-pulse" />
              <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Mesh Network Live</span>
            </div>
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              <Power className="w-4 h-4" />
              Kill Switch
            </button>
          </div>
        </div>
      </aside>

      {!isOpen && !isImmersive && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed left-4 top-4 z-40 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-xl border border-sky-100 text-sky-600"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {isImmersive && (
        <button 
          onClick={() => setIsImmersive(false)}
          className="fixed right-6 top-6 z-50 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-2xl border border-sky-100 text-slate-700 hover:bg-sky-50"
        >
          <Minimize2 className="w-6 h-6" />
        </button>
      )}

      <main className={`flex-1 transition-all duration-500 ease-in-out relative z-10 ${showSidebar ? 'ml-64' : 'ml-0'} p-8 min-h-screen`}>
        {!isImmersive && (
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight capitalize">{currentView}</h1>
                <div className="px-2 py-1 bg-indigo-500/10 text-indigo-600 text-[10px] font-bold rounded uppercase tracking-widest border border-indigo-500/20">Mesh Node Gamma-4</div>
              </div>
              <p className="text-slate-500 font-medium">Platform: AirWatt M3-Utility Swarm Hub</p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <div className="bg-white/70 backdrop-blur-md border border-sky-100 px-5 py-2 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Nodes Linked</span>
                  <span className="text-slate-800 font-bold mono leading-none">4</span>
                </div>
                <div className="w-[1px] h-8 bg-sky-100" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Swarm Pop</span>
                  <span className="text-indigo-600 font-bold leading-none">8</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsImmersive(true)} className="bg-white p-2 rounded-2xl border border-sky-100 shadow-sm hover:bg-sky-50"><Maximize2 className="w-5 h-5" /></button>
                <button className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-2 rounded-2xl font-bold shadow-lg shadow-sky-600/20 transition-transform active:scale-95">Connect</button>
              </div>
            </div>
          </header>
        )}

        <div className={`max-w-7xl mx-auto transition-all duration-700 ${isImmersive ? 'pt-4' : ''}`}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
