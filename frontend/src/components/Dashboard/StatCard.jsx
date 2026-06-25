import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'emerald', loading = false }) => {
  const colorMaps = {
    blue: {
      bg: 'bg-blue-500/10 dark:bg-blue-500/5',
      icon: 'text-blue-500 dark:text-blue-400',
      border: 'hover:border-blue-500/30',
      glow: 'shadow-blue-500/5'
    },
    amber: {
      bg: 'bg-amber-500/10 dark:bg-amber-500/5',
      icon: 'text-amber-500 dark:text-amber-400',
      border: 'hover:border-amber-500/30',
      glow: 'shadow-amber-500/5'
    },
    emerald: {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/5',
      icon: 'text-emerald-500 dark:text-emerald-400',
      border: 'hover:border-emerald-500/30',
      glow: 'shadow-emerald-500/5'
    },
    rose: {
      bg: 'bg-rose-500/10 dark:bg-rose-500/5',
      icon: 'text-rose-500 dark:text-rose-400',
      border: 'hover:border-rose-500/30',
      glow: 'shadow-rose-500/5'
    }
  };

  const scheme = colorMaps[color] || colorMaps.emerald;

  return (
    <div className={`glass relative overflow-hidden rounded-2xl p-6 transition-all duration-300 shadow-md ${scheme.glow} ${scheme.border} border border-slate-200/50 dark:border-slate-800/50 hover:translate-y-[-2px] hover:shadow-lg`}>
      {/* Absolute Decorative Glow */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-3xl opacity-20 -mr-6 -mt-6 ${scheme.icon}`} />

      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wide uppercase">
            {title}
          </span>
          {loading ? (
            <div className="h-9 w-16 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse mt-1" />
          ) : (
            <span className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
              {value}
            </span>
          )}
        </div>

        <div className={`p-3.5 rounded-xl ${scheme.bg} ${scheme.icon}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
