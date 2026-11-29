import React from 'react';
import { 
  LayoutDashboard, 
  Sparkles, 
  TrendingUp, 
  ShoppingBag, 
  BrainCircuit, 
  Tag, 
  ExternalLink,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useBackend } from '../../context/BackendContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: 'Overview' },
  { id: 'fashion-trends', label: 'Fashion Trends', icon: TrendingUp, badge: 'Vision' },
  { id: 'combined-trends', label: 'Combined Trends', icon: Layers, badge: 'CLIP + Sales' },
  { id: 'hm-sales', label: 'H&M Sales Analysis', icon: ShoppingBag, badge: 'Sales Data' },
  { id: 'ai-insights', label: 'AI Trend Insights', icon: BrainCircuit, badge: 'Gemini AI' },
  { id: 'image-tags', label: 'Image Tags', icon: Tag, badge: 'Dataset' },
];

export const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => {
  const { status, BASE_URL } = useBackend();

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#121214] text-zinc-100 flex flex-col justify-between border-r border-zinc-800 transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-6 border-b border-zinc-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-serif font-bold tracking-wide text-white">
                FASHION<span className="text-purple-400">TRENDS</span>
              </h1>
              <p className="text-[10px] tracking-wider uppercase text-zinc-400">
                AI & Sales Trend Engine
              </p>
            </div>
          </div>

          <div className="mt-4 px-3 py-2 rounded-lg bg-zinc-900/90 border border-zinc-800 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${status.online ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
              <span className="text-zinc-300">Backend API</span>
            </span>
            <span className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded ${status.online ? 'text-emerald-400 bg-emerald-950/60' : 'text-rose-400 bg-rose-950/60'}`}>
              {status.online ? 'Connected' : 'Offline'}
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Navigation Menu
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group
                  ${isActive 
                    ? 'bg-purple-600/15 text-purple-300 border border-purple-500/30 shadow-sm' 
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-purple-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive ? (
                  <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
                ) : (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tech Stack Footer / Project Info */}
        <div className="p-4 border-t border-zinc-800/80 bg-zinc-950/40 text-[11px] text-zinc-400 space-y-2">
          <div className="flex items-center justify-between text-zinc-500 text-[10px]">
            <span>College Capstone Project</span>
            <span>v1.0</span>
          </div>
          <div className="flex flex-wrap gap-1 text-[9px] font-mono text-zinc-400">
            <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded">React</span>
            <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded">Flask</span>
            <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded">CLIP</span>
            <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded">Gemini AI</span>
            <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded">H&M Data</span>
          </div>
          <p className="text-[10px] text-zinc-500 leading-tight">
            Target Host: <code className="text-zinc-300">{BASE_URL}</code>
          </p>
        </div>
      </aside>
    </>
  );
};
