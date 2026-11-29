import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, AlertCircle, Lightbulb, TrendingUp, Compass, Cpu, CheckCircle } from 'lucide-react';
import apiService from '../services/api';
import { LoadingState, ErrorState, SectionHeader } from '../components/common/FeedbackStates';

export const AiInsights = () => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastFetched, setLastFetched] = useState(null);

  const fetchAiAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getAiAnalysis();
      setAnalysis(res);
      setLastFetched(new Date());
    } catch (err) {
      setError(err.message || 'Failed to fetch Gemini AI trend analysis.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAiAnalysis();
  }, []);

  // Format AI analysis payload (which might be an object or raw markdown string or nested dict)
  const renderAiContent = () => {
    if (!analysis) return null;

    // Case 1: Simple string response
    if (typeof analysis === 'string') {
      return (
        <div className="prose prose-zinc max-w-none text-sm text-zinc-700 whitespace-pre-line leading-relaxed">
          {analysis}
        </div>
      );
    }

    // Case 2: Object with structured fields like insights, recommendations, summary, etc.
    const summary = analysis.summary || analysis.overview || analysis.trend_summary || analysis.text;
    const explanations = analysis.explanations || analysis.trend_explanations || analysis.analysis || analysis.insights;
    const recommendations = analysis.recommendations || analysis.business_recommendations || analysis.action_items;

    return (
      <div className="space-y-6">
        {/* Executive Summary */}
        {summary && (
          <div className="p-6 rounded-2xl bg-cream-50/80 border border-fashion-border">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-700 mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" /> Executive Trend Overview
            </h4>
            <p className="text-sm text-zinc-800 leading-relaxed font-serif">
              {typeof summary === 'string' ? summary : JSON.stringify(summary)}
            </p>
          </div>
        )}

        {/* Trend Explanations */}
        {explanations && (
          <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-800 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              Gemini Trend Explanations & Dynamics
            </h4>
            {Array.isArray(explanations) ? (
              <div className="space-y-3 pt-2">
                {explanations.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-lavender-50/50 border border-lavender-100/70 text-xs text-zinc-700">
                    {typeof item === 'string' ? item : item.point || item.description || JSON.stringify(item)}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-700 leading-relaxed pt-1 whitespace-pre-line">
                {typeof explanations === 'string' ? explanations : JSON.stringify(explanations, null, 2)}
              </p>
            )}
          </div>
        )}

        {/* Business Recommendations */}
        {recommendations && (
          <div className="bg-[#18181B] text-white p-6 md:p-7 rounded-3xl border border-zinc-800 shadow-md space-y-4">
            <div className="flex items-center gap-2 text-purple-400">
              <Compass className="w-5 h-5" />
              <h4 className="font-serif text-base font-bold text-white">
                Business & Merchandising Recommendations
              </h4>
            </div>
            <p className="text-xs text-zinc-400">
              Actionable advice for fashion buyers, inventory planners, and product designers based on AI multi-source synthesis.
            </p>

            {Array.isArray(recommendations) ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {recommendations.map((rec, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-purple-600/30 text-purple-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      {typeof rec === 'string' ? rec : rec.text || rec.title || JSON.stringify(rec)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 leading-relaxed whitespace-pre-line">
                {typeof recommendations === 'string' ? recommendations : JSON.stringify(recommendations, null, 2)}
              </div>
            )}
          </div>
        )}

        {/* Raw Fallback if none of the explicit keys matched */}
        {!summary && !explanations && !recommendations && (
          <div className="bg-white p-6 rounded-3xl border border-fashion-border">
            <h4 className="text-xs font-semibold uppercase text-zinc-500 mb-3">AI Response Payload</h4>
            <pre className="text-xs font-mono bg-zinc-900 text-zinc-200 p-4 rounded-xl overflow-x-auto whitespace-pre-wrap">
              {JSON.stringify(analysis, null, 2)}
            </pre>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <SectionHeader 
        title="Gemini AI Trend Insights & Strategic Recommendations"
        subtitle="Natural language explanations and merchandising strategies generated by Gemini AI from visual and commercial fashion datasets."
        badge="Gemini LLM"
        action={
          <button
            onClick={fetchAiAnalysis}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-fashion-border rounded-lg text-zinc-700 hover:bg-cream-100 shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-zinc-500 ${loading ? 'animate-spin text-purple-600' : ''}`} />
            Regenerate AI Analysis
          </button>
        }
      />

      {/* Model Spec Card */}
      <div className="bg-gradient-to-r from-purple-900/15 to-indigo-900/15 border border-purple-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-zinc-900">Endpoint: /api/ai-analysis</p>
            <p className="text-zinc-500 text-[11px]">Auto-scheduled every 3 days by APScheduler background service</p>
          </div>
        </div>
        {lastFetched && (
          <div className="text-[11px] font-mono text-zinc-500">
            Last Synced: {lastFetched.toLocaleTimeString()}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {loading ? (
        <LoadingState message="Querying Gemini AI for trend synthesis and business recommendations..." />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchAiAnalysis} />
      ) : (
        renderAiContent()
      )}
    </div>
  );
};
