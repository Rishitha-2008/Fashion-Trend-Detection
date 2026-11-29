import React from 'react';
import { Menu, RefreshCw, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useBackend } from '../../context/BackendContext';

export const Header = ({ onOpenSidebar, activeTab }) => {
  const { status, checkStatus } = useBackend();

  const getPageTitle = (tab) => {
    switch (tab) {
      case 'dashboard': return 'Fashion Trend Intelligence Dashboard';
      case 'fashion-trends': return 'Fashion Trends & Visual Analytics';
      case 'combined-trends': return 'Combined CLIP Visual & H&M Sales Trends';
      case 'hm-sales': return 'H&M Historical Sales & Growth Analytics';
      case 'ai-insights': return 'Gemini AI Trend Insights & Recommendations';
      case 'image-tags': return 'Fashion Image Tag Records & Dataset';
      default: return 'Automatic System for Detecting Trends in Fashion';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-fashion-border px-4 md:px-8 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="p-2 -ml-2 rounded-lg text-zinc-700 hover:bg-zinc-200/60 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base md:text-lg font-serif font-bold text-zinc-900 leading-tight">
            {getPageTitle(activeTab)}
          </h1>
          <p className="text-xs text-zinc-500 hidden sm:block">
            Automatic Fashion Trend Detection & Predictive Intelligence
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Backend connectivity badge */}
        <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
          status.online 
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
            : 'bg-rose-50 text-rose-700 border-rose-200'
        }`}>
          {status.online ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
          )}
          <span>{status.online ? 'Backend Connected (127.0.0.1:5000)' : 'Flask Backend Offline'}</span>
        </div>

        {/* Refresh button */}
        <button
          onClick={() => checkStatus()}
          disabled={status.checking}
          title="Re-check backend status"
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-fashion-border rounded-lg hover:bg-cream-100 shadow-sm transition-colors disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-zinc-600 ${status.checking ? 'animate-spin text-purple-600' : ''}`} />
          <span className="hidden md:inline">Sync Status</span>
        </button>
      </div>
    </header>
  );
};
