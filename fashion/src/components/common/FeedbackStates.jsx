import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingState = ({ message = 'Fetching latest fashion analytics...' }) => (
  <div className="flex flex-col items-center justify-center py-20 px-4 bg-white/70 backdrop-blur-sm rounded-2xl border border-fashion-border/70 shadow-sm">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-2 border-lavender-200 border-t-purple-600 animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-3 h-3 bg-purple-500 rounded-full animate-ping" />
      </div>
    </div>
    <p className="mt-4 text-sm font-medium text-zinc-600 animate-pulse">{message}</p>
    <p className="text-xs text-zinc-400 mt-1">Connecting to Flask backend (http://127.0.0.1:5000)</p>
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-12 px-6 bg-red-50/60 rounded-2xl border border-red-200 text-center">
    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold mb-3 text-lg">
      !
    </div>
    <h4 className="text-base font-semibold text-zinc-900 mb-1">Failed to load data</h4>
    <p className="text-sm text-zinc-600 max-w-md mb-4">{message || 'Unable to retrieve data from the backend.'}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg shadow-sm transition-colors"
      >
        Retry Request
      </button>
    )}
  </div>
);

export const EmptyState = ({ title = 'No records found', message = 'There is currently no data returned from this endpoint.', action }) => (
  <div className="flex flex-col items-center justify-center py-14 px-6 bg-cream-50/50 rounded-2xl border border-dashed border-fashion-border text-center">
    <div className="w-10 h-10 rounded-full bg-lavender-100 flex items-center justify-center text-purple-600 mb-3">
      ✦
    </div>
    <h4 className="text-sm font-semibold text-zinc-800 mb-1">{title}</h4>
    <p className="text-xs text-zinc-500 max-w-sm mb-3">{message}</p>
    {action}
  </div>
);

export const SectionHeader = ({ title, subtitle, badge, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-fashion-border/80 gap-3 mb-6">
    <div>
      <div className="flex items-center gap-2">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-zinc-900 tracking-tight">
          {title}
        </h2>
        {badge && (
          <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-lavender-100 text-purple-700 rounded-full">
            {badge}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs md:text-sm text-zinc-500 mt-1">{subtitle}</p>}
    </div>
    {action && <div className="flex items-center gap-2">{action}</div>}
  </div>
);
