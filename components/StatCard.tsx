
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, unit, trend, icon }) => {
  return (
    <div className="bg-white/60 backdrop-blur-xl border border-white/40 p-6 rounded-3xl relative overflow-hidden group shadow-sm hover:shadow-xl hover:shadow-sky-500/5 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-sky-50 rounded-2xl group-hover:bg-sky-100 transition-colors text-sky-600 shadow-inner">
          {icon}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <h3 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-1">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-slate-900 tracking-tighter mono">{value}</span>
          <span className="text-slate-400 font-bold text-sm uppercase tracking-tighter">{unit}</span>
        </div>
      </div>
      <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:opacity-10 transition-opacity">
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
