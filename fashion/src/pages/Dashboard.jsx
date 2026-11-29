
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Sparkles, 
  Database, 
  Clock, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  Cpu,
  BarChart3,
  Layers
} from 'lucide-react';
import apiService from '../services/api';
import { LoadingState, ErrorState, SectionHeader } from '../components/common/FeedbackStates';
import { useBackend } from '../context/BackendContext';

export const Dashboard = ({ onNavigate }) => {
  const { status } = useBackend();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState({
    fashionpedia: null,
    trends: null,
    combined: null,
    sales: null,
    aiAnalysis: null,
    imageTags: null,
  });

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      const results = await Promise.allSettled([
        apiService.getTrends(),
        apiService.getCombinedTrends(),
        apiService.getFashionpediaData(),
        apiService.getHmSales(),
        apiService.getImageTags(),
      ]);

      setData({
        trends: results[0].status === 'fulfilled' ? results[0].value : null,
        combined: results[1].status === 'fulfilled' ? results[1].value : null,
        fashionpedia: results[2].status === 'fulfilled' ? results[2].value : null,
        sales: results[3].status === 'fulfilled' ? results[3].value : null,
        imageTags: results[4].status === 'fulfilled' ? results[4].value : null,
      });

      const allFailed = results.every((r) => r.status === 'rejected');

      if (allFailed) {
        setError('Could not connect to Flask backend or all endpoints returned errors.');
      }
    } catch (err) {
      setError(err.message || 'Failed to load dashboard overview data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Extract records from different API response formats
  const getRecords = (obj, possibleKeys = []) => {
    if (!obj) return [];

    if (Array.isArray(obj)) return obj;

    if (Array.isArray(obj.data)) return obj.data;
    if (Array.isArray(obj.records)) return obj.records;
    if (Array.isArray(obj.items)) return obj.items;

    for (const key of possibleKeys) {
      if (Array.isArray(obj[key])) {
        return obj[key];
      }
    }

    return [];
  };

  const getRecordCount = (obj, possibleKeys = []) => {
    return getRecords(obj, possibleKeys).length;
  };

  const combinedRows = getRecords(data.combined, [
    'combined_trends',
    'data',
    'records',
    'items'
  ]);

  const imageTagRows = getRecords(data.imageTags, [
    'image_tags',
    'tags',
    'results',
    'fashion_tags',
    'image_tag',
    'data',
    'records',
    'items'
  ]);

  const trendRows = getRecords(data.trends, [
    'trends',
    'data',
    'records',
    'items'
  ]);

  const salesRows = getRecords(data.sales, [
    'hm_sales',
    'sales',
    'data',
    'records',
    'items'
  ]);

  const imageTagsCount = imageTagRows.length;
  const trendsCount = trendRows.length;
  const combinedCount = combinedRows.length;
  const salesCount = salesRows.length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner with College Project Overview */}
      <div className="relative overflow-hidden rounded-3xl bg-[#121214] text-white p-7 md:p-10 border border-zinc-800 shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            College Capstone Project
          </div>
          <h1 className="text-2xl md:text-4xl font-serif font-bold tracking-tight text-white leading-tight">
            Automatic System for Detecting Trends in Fashion
          </h1>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed font-light">
            An intelligent fashion analytics platform integrating computer vision (CLIP image tagger) and historical H&M customer sales logs to detect emergent clothing categories, patterns, and palettes. Powered by Gemini AI for executive trend explanations and automated APScheduler recurring runs every 3 days.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/60">
              <Cpu className="w-4 h-4 text-purple-400" /> CLIP Image Tagging
            </span>
            <span className="flex items-center gap-1.5 bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/60">
              <ShoppingBag className="w-4 h-4 text-amber-400" /> H&M Sales Analytics
            </span>
            <span className="flex items-center gap-1.5 bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/60">
              <Sparkles className="w-4 h-4 text-emerald-400" /> Gemini AI Explanations
            </span>
            <span className="flex items-center gap-1.5 bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/60">
              <Clock className="w-4 h-4 text-blue-400" /> APScheduler 3-Day Cron
            </span>
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute right-0 top-0 bottom-0 w-96 bg-gradient-to-l from-purple-900/20 to-transparent pointer-events-none" />
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Backend connection warning banner if offline */}
      {!status.online && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start justify-between gap-3 text-amber-900">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold">Flask Backend is not responding at http://127.0.0.1:5000</p>
              <p className="text-xs text-amber-700 mt-0.5">
                Ensure your Flask server is running (<code className="font-mono bg-amber-100/80 px-1 py-0.5 rounded">python app.py</code>) to display live data from your SQLite and ML models.
              </p>
            </div>
          </div>
          <button 
            onClick={fetchDashboardData}
            className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-amber-200/60 hover:bg-amber-200 text-amber-900 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Dataset Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Image Tags */}
        <div 
          onClick={() => onNavigate('image-tags')}
          className="bg-white p-5 rounded-2xl border border-fashion-border/80 shadow-sm hover:shadow-md hover:border-purple-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Image Tags Dataset
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-zinc-900 font-serif">
              {loading ? '...' : imageTagsCount}
            </div>
            <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
              <span>Labeled fashion items</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-purple-600 transition-colors" />
            </p>
          </div>
        </div>

        {/* Card 2: Trends records */}
        <div 
          onClick={() => onNavigate('fashion-trends')}
          className="bg-white p-5 rounded-2xl border border-fashion-border/80 shadow-sm hover:shadow-md hover:border-purple-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Fashion Trends
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-zinc-900 font-serif">
              {loading ? '...' : trendsCount}
            </div>
            <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
              <span>Category & pattern metrics</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-600 transition-colors" />
            </p>
          </div>
        </div>

        {/* Card 3: Combined Trends */}
        <div 
          onClick={() => onNavigate('combined-trends')}
          className="bg-white p-5 rounded-2xl border border-fashion-border/80 shadow-sm hover:shadow-md hover:border-purple-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Combined Trends
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-zinc-900 font-serif">
              {loading ? '...' : combinedCount}
            </div>
            <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
              <span>Vision + Sales fused score</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
            </p>
          </div>
        </div>

        {/* Card 4: H&M Sales */}
        <div 
          onClick={() => onNavigate('hm-sales')}
          className="bg-white p-5 rounded-2xl border border-fashion-border/80 shadow-sm hover:shadow-md hover:border-purple-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              H&M Sales Logs
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-zinc-900 font-serif">
              {loading ? '...' : salesCount}
            </div>
            <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
              <span>Historical purchase records</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-amber-600 transition-colors" />
            </p>
          </div>
        </div>
      </div>

      {/* Main Highlights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Latest Overview of Fashion Trends */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-7 border border-fashion-border shadow-sm">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-fashion-border">
            <div>
              <h3 className="font-serif text-lg font-bold text-zinc-900">
                Latest Fashion Trends Overview
              </h3>
              <p className="text-xs text-zinc-500">
                Live rankings extracted from Fashionpedia images and combined H&M sales
              </p>
            </div>
            <button
              onClick={() => onNavigate('combined-trends')}
              className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              View Full Analysis <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {loading ? (
            <LoadingState message="Loading latest trend overview..." />
          ) : error && !data.combined && !data.trends ? (
            <ErrorState message={error} onRetry={fetchDashboardData} />
          ) : (
            <div className="space-y-4">
              {/* Extract top trends preview */}
              {combinedRows.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 text-zinc-400 font-semibold uppercase tracking-wider">
                        <th className="py-2.5 px-3">Rank</th>
                        <th className="py-2.5 px-3">Category / Item</th>
                        <th className="py-2.5 px-3 text-right">Vision %</th>
                        <th className="py-2.5 px-3 text-right">Sales %</th>
                        <th className="py-2.5 px-3 text-right">Combined Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {combinedRows.slice(0, 5).map((row, idx) => (
                        <tr key={idx} className="hover:bg-cream-50/50 transition-colors">
                          <td className="py-3 px-3 font-semibold text-zinc-500">#{idx + 1}</td>
                          <td className="py-3 px-3 font-medium text-zinc-900 capitalize">
                            {row.trend_name || row.category || row.name || row.item || row.clothing_type || `Item ${idx+1}`}
                            {row.dimension ? ` (${row.dimension})` : ''}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-zinc-600">
                            {row.image_percentage != null ? `${Number(row.image_percentage).toFixed(1)}%` : (row.image_pct ?? '-')}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-zinc-600">
                            {row.sales_percentage != null ? `${Number(row.sales_percentage).toFixed(1)}%` : (row.sales_pct ?? '-')}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <span className="inline-block px-2.5 py-0.5 rounded-full font-mono text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                              {row.combined_score != null ? Number(row.combined_score).toFixed(2) : (row.score ?? '-')}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : trendRows.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trendRows.slice(0, 6).map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-cream-50/70 border border-fashion-border/70 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-zinc-800 capitalize">
                          {item.category || item.name || item.clothing_type || item.pattern || `Trend #${idx+1}`}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {item.count ? `${item.count} detections` : item.pattern ? `Pattern: ${item.pattern}` : 'Fashion Trend item'}
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold text-purple-700 bg-lavender-100 px-2 py-0.5 rounded">
                        {item.percentage ? `${item.percentage}%` : (item.score ?? `#${idx+1}`)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-zinc-500 text-xs">
                  Connect to Flask backend to view live top trends and model findings.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right 1 Col: AI Insights Spotlight Preview */}
        <div className="bg-gradient-to-b from-[#1E1B24] to-[#121214] text-white rounded-3xl p-6 md:p-7 border border-zinc-800 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Gemini AI Insights</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-white mb-2">
              Automated Business Intelligence
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Gemini LLM synthesizes computer vision tags and sales velocity into clear executive summaries and merchandising recommendations.
            </p>

            <div className="mt-5 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 text-xs text-zinc-300 space-y-2">
              <div className="flex items-center gap-2 text-purple-400 font-semibold text-[11px]">
                <Clock className="w-3.5 h-3.5" />
                <span>Runs Every 3 Days via APScheduler</span>
              </div>
              <p className="text-zinc-400 text-[11px] italic">
                "Trends evolve dynamically. Automatic background jobs refresh trend regressions and notify merchandising teams."
              </p>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={() => onNavigate('ai-insights')}
              className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
            >
              <span>Explore AI Insights</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
