
import React from 'react';
import { VisibilityMetric } from '../types';

interface MetricCardProps {
  metric: VisibilityMetric;
  icon: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric, icon }) => {
  const trendColor = metric.trend === 'up' ? 'text-emerald-500' : metric.trend === 'down' ? 'text-rose-500' : 'text-slate-400';
  const trendIcon = metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→';

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-50 rounded-lg text-indigo-600">
          {icon}
        </div>
        <div className={`text-sm font-bold ${trendColor}`}>
          {trendIcon} {metric.score}%
        </div>
      </div>
      <h3 className="font-semibold text-slate-800 mb-1">{metric.label}</h3>
      <p className="text-xs text-slate-500 line-clamp-2">{metric.description}</p>
      
      <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${metric.score > 70 ? 'bg-emerald-500' : metric.score > 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
          style={{ width: `${metric.score}%`, transition: 'width 0.8s ease-out' }}
        />
      </div>
    </div>
  );
};

export default MetricCard;
