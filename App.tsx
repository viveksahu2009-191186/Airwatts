
import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import StatCard from './components/StatCard';
import { ViewType, TurbineTelemetry, WindData, AIInsight } from './types';
import { MOCK_TELEMETRY, COLORS } from './constants';
import { getAIInsights } from './services/geminiService';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { 
  Zap, 
  Wind, 
  Activity, 
  Cpu, 
  Thermometer,
  Waves,
  Droplets,
  Camera,
  Navigation,
  Share2,
  Cloud,
  BrainCircuit,
  AlertTriangle,
  TrendingUp,
  Target,
  CheckCircle2,
  Clock,
  Scan,
  ShieldCheck,
  Wrench,
  Leaf,
  Filter
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('overview');
  const [telemetry, setTelemetry] = useState<TurbineTelemetry>(MOCK_TELEMETRY);
  const [wind, setWind] = useState<WindData>({
    speed: 12.4,
    direction: 240,
    gustSpeed: 15.2,
    shearFactor: 0.14,
    profile: [
      { altitude: 100, speed: 8.5 },
      { altitude: 200, speed: 10.2 },
      { altitude: 300, speed: 12.4 },
      { altitude: 400, speed: 14.1 },
      { altitude: 500, speed: 15.8 },
    ],
    humidity: 78,
    irradiance: 850
  });
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [isAnalysing, setIsAnalysing] = useState(false);

  const fetchAIInsights = useCallback(async () => {
    setIsAnalysing(true);
    const insights = await getAIInsights(telemetry, wind);
    setAiInsight(insights);
    setIsAnalysing(false);
  }, [telemetry, wind]);

  useEffect(() => {
    fetchAIInsights();
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        powerOutput: Math.max(0, prev.powerOutput + (Math.random() - 0.5) * 5),
        solarOutput: Math.max(0, prev.solarOutput + (Math.random() - 0.5) * 2),
        waterHarvestRate: Math.max(2, prev.waterHarvestRate + (Math.random() - 0.5) * 0.5),
        waterTotal: prev.waterTotal + 0.1,
        carbonCaptureRate: Math.max(1.2, prev.carbonCaptureRate + (Math.random() - 0.5) * 0.2),
        carbonTotal: prev.carbonTotal + 0.05,
        airProcessedDay: prev.airProcessedDay + 2.5,
        meshStability: Math.min(100, Math.max(90, prev.meshStability + (Math.random() - 0.5) * 0.2)),
        heliumLevel: Math.max(0, prev.heliumLevel - 0.001),
        rpm: prev.rpm + (Math.random() - 0.5) * 10
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderOverview = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Power" value={(telemetry.powerOutput + telemetry.solarOutput).toFixed(1)} unit="kW" trend={1.8} icon={<Zap className="w-5 h-5" />} />
        <StatCard title="Carbon Capture" value={telemetry.carbonCaptureRate.toFixed(1)} unit="kg/h" trend={0.4} icon={<Leaf className="w-5 h-5 text-emerald-500" />} />
        <StatCard title="Water Yield" value={telemetry.waterHarvestRate.toFixed(1)} unit="L/h" trend={0.5} icon={<Droplets className="w-5 h-5 text-blue-500" />} />
        <StatCard title="Mesh Health" value={telemetry.meshStability.toFixed(1)} unit="%" icon={<Activity className="w-5 h-5 text-green-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Utility Yield Dynamics</h3>
              <p className="text-slate-500 text-sm font-medium">Real-time hybrid generation (Wind + Solar + Carbon)</p>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={Array.from({ length: 24 }, (_, i) => ({ time: `${i}:00`, value: 500 + Math.random() * 100 }))}>
                <defs>
                  <linearGradient id="colorMixed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.2}/>
                    <stop offset="95%" stopColor={COLORS.secondary} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="value" stroke={COLORS.primary} strokeWidth={4} fill="url(#colorMixed)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-2xl border border-sky-100 rounded-[2.5rem] p-8 flex flex-col shadow-2xl overflow-hidden ring-1 ring-white/50">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-600/20">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-800 tracking-tight">Stratos AI Insights</h3>
              <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Next-Gen Predictive Pilot</p>
            </div>
          </div>

          {isAnalysing ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
              </div>
              <p className="text-slate-400 font-bold text-sm tracking-tight">Synthesizing multi-resource vectors...</p>
            </div>
          ) : aiInsight ? (
            <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
              <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-indigo-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Tactical Strategy</span>
                </div>
                <p className="text-indigo-900 text-sm font-bold leading-relaxed">{aiInsight.recommendation}</p>
              </div>

              <div className="space-y-4 px-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Carbon Captured (Tot)</span>
                  <span className="text-xs font-black text-slate-900 mono">{telemetry.carbonTotal.toFixed(1)} kg</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                    style={{ width: `${Math.min(100, (telemetry.carbonTotal / 500) * 100)}%` }} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm group hover:border-indigo-200 transition-colors">
                   <div className="flex items-center gap-2 mb-2">
                     <AlertTriangle className={`w-3.5 h-3.5 ${aiInsight.riskAssessment === 'High' ? 'text-red-500' : aiInsight.riskAssessment === 'Moderate' ? 'text-amber-500' : 'text-green-500'}`} />
                     <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Operational Risk</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <div className={`w-2 h-2 rounded-full ${aiInsight.riskAssessment === 'High' ? 'bg-red-500' : aiInsight.riskAssessment === 'Moderate' ? 'bg-amber-500' : 'bg-green-500'} animate-pulse`} />
                     <span className={`text-xs font-black uppercase ${aiInsight.riskAssessment === 'High' ? 'text-red-700' : aiInsight.riskAssessment === 'Moderate' ? 'text-amber-700' : 'text-green-700'}`}>
                       {aiInsight.riskAssessment}
                     </span>
                   </div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm group hover:border-indigo-200 transition-colors">
                   <div className="flex items-center gap-2 mb-2">
                     <Target className="w-3.5 h-3.5 text-indigo-500" />
                     <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Optimal Alt</span>
                   </div>
                   <span className="text-xl font-black text-slate-800 tracking-tighter mono">{aiInsight.optimalAltitude}<span className="text-xs text-slate-400 ml-1">m</span></span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-default">
                  <div className="p-2 bg-sky-50 rounded-lg shrink-0">
                    <Cloud className="w-4 h-4 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Buoyancy Optimization</h4>
                    <p className="text-[11px] text-slate-600 font-medium leading-normal">{aiInsight.buoyancyStrategy}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-default">
                  <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                    <Navigation className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Swarm Intelligence</h4>
                    <p className="text-[11px] text-slate-600 font-medium leading-normal">{aiInsight.swarmOptimization}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={fetchAIInsights} 
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-[0.98] shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2 group"
              >
                <Activity className="w-4 h-4 group-hover:animate-spin" />
                Sync Core Diagnostics
              </button>
            </div>
          ) : (
             <div className="flex-1 flex items-center justify-center">
                <button 
                  onClick={fetchAIInsights}
                  className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest border border-indigo-100 hover:bg-indigo-100 transition-colors"
                >
                  Initialize Stratos AI
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderCarbonView = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-emerald-900 text-white p-12 rounded-[3rem] relative overflow-hidden shadow-2xl border border-white/10">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500 text-white text-[10px] font-black rounded-full uppercase tracking-widest mb-6">
            <Leaf className="w-3 h-3" /> MOF Sequestration Core
          </div>
          <h2 className="text-5xl font-black tracking-tighter mb-4">Carbon Capture Dynamics</h2>
          <p className="text-emerald-100/70 text-lg font-medium leading-relaxed">
            Harnessing advanced Metal-Organic Frameworks (MOF) at altitude. Our airborne units filter CO₂ directly from atmospheric flows with 94% absorption efficiency.
          </p>
        </div>
        <Wind className="absolute -right-16 -bottom-16 w-96 h-96 text-white opacity-5 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Daily Air Processed" 
          value={Number(telemetry.airProcessedDay).toLocaleString()} 
          unit="m³/day" 
          trend={1.2} 
          icon={<Filter className="w-5 h-5 text-emerald-500" />} 
        />
        <StatCard 
          title="Daily CO₂ Captured" 
          value={(telemetry.carbonCaptureRate * 10).toFixed(1)} 
          unit="kg/day" 
          trend={0.8} 
          icon={<Leaf className="w-5 h-5 text-emerald-600" />} 
        />
        <StatCard 
          title="Annual Projection" 
          value={(telemetry.carbonCaptureRate * 10 * 365 / 1000).toFixed(1)} 
          unit="tons/yr" 
          trend={2.4} 
          icon={<TrendingUp className="w-5 h-5 text-emerald-400" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-8 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8">Direct Air Capture Performance</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={Array.from({ length: 7 }, (_, i) => ({ day: `Day ${i+1}`, val: 10 + Math.random() * 30 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="val" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-2xl border border-emerald-100 rounded-[2.5rem] p-8 shadow-xl">
           <h3 className="text-lg font-black text-slate-800 tracking-tight mb-6">Filter Specifications</h3>
           <div className="space-y-6">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-2">Material Compound</p>
                <p className="text-xs font-bold text-slate-700 leading-relaxed">Metallic-Organic Framework (MOF-177 Enhanced). Engineered for maximum surface area-to-volume ratio at 300m+ altitude.</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-slate-400">Saturation Level</span>
                  <span className="text-xs font-black text-slate-900">{((telemetry.carbonTotal % 100)).toFixed(1)}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: `${telemetry.carbonTotal % 100}%` }} />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-slate-400">Air Intake Flow</span>
                  <span className="text-xs font-black text-slate-900">{(telemetry.airProcessedDay / 24).toFixed(0)} m³/hr</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-400" style={{ width: '75%' }} />
                </div>
              </div>
              <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20">
                Initiate Purge Cycle
              </button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderHealthView = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Motor Temp" value={telemetry.motorTemp.toFixed(1)} unit="°C" trend={1.2} icon={<Thermometer className="w-5 h-5 text-orange-500" />} />
        <StatCard title="Vibration" value={telemetry.vibrationLevel.toFixed(2)} unit="mm/s" trend={-0.05} icon={<Activity className="w-5 h-5 text-purple-500" />} />
        <StatCard title="Tether Tension" value={telemetry.tetherTension.toFixed(1)} unit="kN" trend={0.3} icon={<Waves className="w-5 h-5 text-sky-500" />} />
      </div>

      <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-green-500 text-white rounded-2xl shadow-lg shadow-green-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight">System Integrity Matrix</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-time health monitoring</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {[
            { label: 'Helium Pressure', value: telemetry.heliumPressure, unit: 'PSI', max: 20, status: 'Normal' },
            { label: 'Blade Efficiency', value: telemetry.bladeEfficiency, unit: '%', max: 100, status: 'Optimal' },
            { label: 'MOF Filter Saturation', value: Math.min(100, Number((telemetry.carbonTotal / 10).toFixed(1))), unit: '%', max: 100, status: 'Stable' },
            { label: 'Avionics Sync', value: 99.8, unit: '%', max: 100, status: 'Nominal' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-sm font-black text-slate-700">{item.label}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{item.status}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-slate-900 mono">{item.value}</span>
                  <span className="text-[10px] text-slate-400 ml-1 font-bold">{item.unit}</span>
                </div>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-50">
                <div 
                  className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full transition-all duration-1000"
                  style={{ width: `${(Number(item.value) / item.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout currentView={view} setView={setView}>
      {view === 'overview' && renderOverview()}
      {view === 'carbon' && renderCarbonView()}
      {view === 'swarm' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/80 p-8 rounded-[2.5rem] border border-sky-100 shadow-sm">
              <h4 className="text-slate-900 font-black mb-6 uppercase text-sm tracking-widest flex items-center gap-2">
                <Share2 className="w-4 h-4 text-sky-500" /> Neighbor Node Mesh
              </h4>
              <div className="space-y-4">
                  {[
                    { name: 'Gamma-2', dist: '1.2km', power: '240kW', status: 'Stable' },
                    { name: 'Gamma-3', dist: '0.8km', power: '510kW', status: 'Syncing' },
                    { name: 'Gamma-5', dist: '2.5km', power: '120kW', status: 'Maintenance' },
                  ].map(node => (
                    <div key={node.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div>
                        <p className="font-black text-slate-800 text-xs">{node.name}</p>
                        <p className="text-[10px] text-slate-400">{node.dist} away</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sky-600 text-xs">{node.power}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black">{node.status}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
            
            <div className="lg:col-span-2 bg-slate-900 p-8 rounded-[2.5rem] relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="text-sky-400 font-black mb-4 uppercase text-sm tracking-widest">Swarm Real-time Telemetry</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  {[
                    { label: 'Active Drones', val: telemetry.activeDrones },
                    { label: 'Avg Battery', val: '88%' },
                    { label: 'Signal Str.', val: '-42dBm' },
                    { label: 'Coverage', val: '94%' },
                  ].map(stat => (
                    <div key={stat.label} className="bg-white/5 p-4 rounded-2xl border border-white/10">
                        <p className="text-[10px] text-slate-500 font-black uppercase mb-1">{stat.label}</p>
                        <p className="text-xl font-black text-white">{stat.val}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex gap-4">
                  <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-xl text-xs font-bold transition-all">Recall Swarm</button>
                  <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl text-xs font-bold transition-all">Launch Patrol</button>
                </div>
              </div>
              <Navigation className="absolute -right-10 -bottom-10 w-64 h-64 text-white opacity-5 group-hover:rotate-12 transition-transform duration-1000" />
            </div>
          </div>
        </div>
      )}
      {view === 'maintenance' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-8 shadow-sm">
                <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8 flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-green-500" />
                  Platform Component Health
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { label: 'Rotor Blade Alpha', health: 98, status: 'Optimal' },
                    { label: 'Rotor Blade Beta', health: 97, status: 'Optimal' },
                    { label: 'MOF Carbon Filter', health: Math.round(100 - (telemetry.carbonTotal % 100)), status: 'Capturing' },
                    { label: 'Solar Shroud Material', health: 94, status: 'Cleaning Required' },
                    { label: 'Tether Core Integrity', health: 99, status: 'Optimal' },
                    { label: 'Helium Containment Wall', health: Math.round(telemetry.heliumLevel), status: 'Stable' },
                    { label: 'Atmospheric Funnel', health: 91, status: 'Filter Check' },
                    { label: 'Swarm Docking Hub', health: 100, status: 'Optimal' },
                  ].map((comp, idx) => (
                    <div key={idx} className="space-y-3">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-xs font-black uppercase text-slate-400 tracking-widest">{comp.label}</p>
                          <p className="text-[10px] font-bold text-slate-500">{comp.status}</p>
                        </div>
                        <span className="text-sm font-black text-slate-900 mono">{comp.health}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${Number(comp.health) > 95 ? 'bg-green-500' : Number(comp.health) > 90 ? 'bg-sky-500' : 'bg-amber-500'}`}
                          style={{ width: `${comp.health}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black tracking-tight">Daily Swarm Inspection</h3>
                    <p className="text-slate-400 text-sm font-medium">Deploy 8 drones for synchronous visual & thermal profiling.</p>
                  </div>
                  <button className="bg-sky-500 hover:bg-sky-400 text-white font-black px-10 py-4 rounded-2xl shadow-xl shadow-sky-500/20 transition-all active:scale-95 flex items-center gap-2 group">
                    <Scan className="w-5 h-5 group-hover:animate-pulse" />
                    INITIATE FULL SCAN
                  </button>
                </div>
                <Activity className="absolute -right-10 -bottom-10 w-48 h-48 text-white opacity-5 group-hover:rotate-12 transition-all duration-1000" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white/90 backdrop-blur-2xl border border-sky-100 rounded-[2.5rem] p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-amber-500 text-white rounded-2xl shadow-lg shadow-amber-500/20">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-800 tracking-tight">Maintenance Protocol</h3>
                      <p className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Daily Drone-Ops Check</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Clock className="w-3 h-3" /> Recent Drone Log
                      </h4>
                      {aiInsight?.recentDroneChecks.map((log, i) => (
                        <div key={i} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0">
                            <Navigation className="w-4 h-4 text-sky-500" />
                          </div>
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[10px] font-black text-slate-900">{log.droneId}</span>
                              <span className="text-[9px] font-bold text-slate-400 uppercase">{log.timestamp}</span>
                            </div>
                            <p className="text-[11px] font-medium text-slate-600 leading-tight">{log.result}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3" /> Scheduled AI Tasks
                      </h4>
                      {aiInsight?.maintenanceSchedule.map((task, i) => (
                        <div key={i} className="bg-white border border-slate-100 p-4 rounded-2xl flex items-start gap-3 hover:border-amber-200 transition-colors group">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${task.priority === 'High' ? 'bg-red-50 text-red-500' : task.priority === 'Medium' ? 'bg-amber-50 text-amber-500' : 'bg-slate-50 text-slate-500'}`}>
                            <Wrench className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[10px] font-black text-slate-900">{task.component}</span>
                              <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase ${task.priority === 'High' ? 'bg-red-100 text-red-600' : task.priority === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                                {task.priority}
                              </span>
                            </div>
                            <p className="text-[11px] font-bold text-slate-700 leading-tight">{task.task}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {view === 'health' && renderHealthView()}
      {view === 'surveillance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 rounded-[2.5rem] aspect-video flex items-center justify-center relative overflow-hidden">
              <p className="text-slate-500 font-bold tracking-widest text-xs">DRONE-FEED-01 (UAV-7)</p>
              <Camera className="absolute w-24 h-24 text-slate-800 opacity-20" />
            </div>
            <div className="bg-slate-900 rounded-[2.5rem] aspect-video flex items-center justify-center relative overflow-hidden">
              <p className="text-slate-500 font-bold tracking-widest text-xs">DRONE-FEED-02 (UAV-4)</p>
              <Camera className="absolute w-24 h-24 text-slate-800 opacity-20" />
            </div>
          </div>
        </div>
      )}
      {view === 'weather' && (
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-10 shadow-sm">
           <h2 className="text-2xl font-black text-slate-800 mb-8 tracking-tight">Atmospheric Composition</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Humidity</span>
                <p className="text-3xl font-black text-slate-800 mono">{wind.humidity}%</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Irradiance</span>
                <p className="text-3xl font-black text-amber-600 mono">{wind.irradiance} <span className="text-sm">W/m²</span></p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Wind Spd</span>
                <p className="text-3xl font-black text-slate-800 mono">{wind.speed} <span className="text-sm">m/s</span></p>
              </div>
           </div>
        </div>
      )}
      {(view === 'telemetry' || view === 'ai') && (
        <div className="p-20 text-center bg-white/40 backdrop-blur-md border-2 border-dashed border-sky-100 rounded-[3rem]">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Advanced Diagnostic Mode</h2>
          <p className="text-slate-500 font-bold mt-4 tracking-tight">Calibrating multi-modal sensor arrays and mesh synchronization.</p>
        </div>
      )}
    </Layout>
  );
};

export default App;
