
import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend
} from 'recharts';
import { RefreshCw, ArrowUpDown, Award, Info, Sparkles } from 'lucide-react';
import apiService from '../services/api';
import { LoadingState, ErrorState, EmptyState, SectionHeader } from '../components/common/FeedbackStates';

export const CombinedTrendAnalysis = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('combined_score');
  const [sortOrder, setSortOrder] = useState('desc');

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getCombinedTrends();
      setData(res);
    } catch (err) {
      setError(err.message || 'Failed to fetch combined trend analysis.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Standardize combined trend data into an array
  const getNormalizedRows = () => {
    if (!data) return [];

    let list = [];

    if (Array.isArray(data)) {
      list = [...data];
    } else if (data.combined_trends && Array.isArray(data.combined_trends)) {
      list = [...data.combined_trends];
    } else if (data.data && Array.isArray(data.data)) {
      list = [...data.data];
    } else if (data.trends && Array.isArray(data.trends)) {
      list = [...data.trends];
    } else if (typeof data === 'object') {
      list = Object.entries(data).map(([k, v]) => {
        if (typeof v === 'object') return { name: k, ...v };
        return { name: k, combined_score: v };
      });
    }

    return list.map((item, idx) => ({
      id: item.id || idx,

      category: item.dimension === 'category'
        ? item.trend_name
        : (item.category || item.name || item.clothing_type || item.item || '—'),

      pattern: item.dimension === 'pattern'
        ? item.trend_name
        : (item.pattern || item.dominant_pattern || '—'),

      image_percentage: Number(
        item.image_percentage ?? item.image_pct ?? item.image_score ?? 0
      ),

      sales_percentage: Number(
        item.sales_percentage ?? item.sales_pct ?? item.sales_score ?? 0
      ),

      combined_score: Number(
        item.combined_score ?? item.score ?? item.combined ?? 0
      ),

      trend_name: item.trend_name,
      dimension: item.dimension
    })).sort((a, b) => {
      const valA = a[sortBy] ?? 0;
      const valB = b[sortBy] ?? 0;
      return sortOrder === 'desc' ? valB - valA : valA - valB;
    });
  };

  const rows = getNormalizedRows();
  const topRanked = rows.slice(0, 3);

  const toggleSort = (key) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(key);
      setSortOrder('desc');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <SectionHeader
        title="Combined Trend Analysis"
        subtitle="Bridging visual frequency from Fashionpedia images with commercial velocity from historical H&M customer sales."
        badge="Multimodal Fusion"
        action={
          <button
            onClick={fetchData}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-fashion-border rounded-lg text-zinc-700 hover:bg-cream-100 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
            Refresh
          </button>
        }
      />

      {loading ? (
        <LoadingState message="Calculating combined vision and sales trend metrics..." />
      ) : error && rows.length === 0 ? (
        <ErrorState message={error} onRetry={fetchData} />
      ) : (
        <div className="space-y-8">

          {/* Methodology Info Banner */}
          <div className="p-4 rounded-2xl bg-lavender-50 border border-lavender-200/80 flex items-start gap-3">
            <Info className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-700 leading-relaxed">
              <span className="font-semibold text-purple-900">
                How Combined Trends are Calculated:{' '}
              </span>
              The system fuses visual representation (frequency of garment detection across Fashionpedia images) with actual commercial demand (H&M historical purchase logs). The combined score identifies items that have both high visual frequency and commercial demand.
            </div>
          </div>

          {/* Top Ranking Cards */}
          {topRanked.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-purple-600" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-600">
                  Top-Ranking Categories & Patterns
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {topRanked.map((rank, index) => (
                  <div
                    key={rank.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      index === 0
                        ? 'bg-[#18181B] text-white border-zinc-800 shadow-lg'
                        : 'bg-white border-fashion-border shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${
                        index === 0 ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'
                      }`}>
                        #{index + 1} Trend
                      </span>

                      <span className={`text-xs font-mono font-bold ${
                        index === 0 ? 'text-purple-300' : 'text-purple-700'
                      }`}>
                        Score: {rank.combined_score.toFixed(2)}
                      </span>
                    </div>

                    <h4 className="text-lg font-serif font-bold capitalize mt-1 mb-2">
                      {rank.trend_name || rank.category}
                    </h4>

                    <div className="text-xs space-y-1.5 pt-2 border-t border-zinc-200/30">
                      <div className="flex justify-between">
                        <span className={index === 0 ? 'text-zinc-400' : 'text-zinc-500'}>
                          Type:
                        </span>
                        <span className="font-medium capitalize">
                          {rank.dimension}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className={index === 0 ? 'text-zinc-400' : 'text-zinc-500'}>
                          Vision %:
                        </span>
                        <span className="font-mono font-medium">
                          {rank.image_percentage.toFixed(1)}%
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className={index === 0 ? 'text-zinc-400' : 'text-zinc-500'}>
                          Sales %:
                        </span>
                        <span className="font-mono font-medium">
                          {rank.sales_percentage.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comparison Chart */}
          <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-zinc-900">
                Visual Trends vs Historical Sales Comparison
              </h3>
              <p className="text-xs text-zinc-500">
                Comparing Fashionpedia image appearance against H&M sales share
              </p>
            </div>

            {rows.length > 0 ? (
              <div className="h-80 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={rows.slice(0, 10)}
                    margin={{ top: 10, right: 20, left: -10, bottom: 25 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0ECE1" />
                    <XAxis
                      dataKey="trend_name"
                      tick={{ fill: '#71717A', fontSize: 11 }}
                      angle={-20}
                      textAnchor="end"
                      interval={0}
                    />
                    <YAxis tick={{ fill: '#71717A', fontSize: 11 }} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181B',
                        borderRadius: '8px',
                        color: '#fff',
                        border: 'none',
                        fontSize: '12px'
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Bar dataKey="image_percentage" fill="#8A64DC" name="Vision Image %" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="sales_percentage" fill="#D4AF37" name="H&M Sales %" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState
                title="No comparison data"
                message="Combined trend array is empty from /api/combined-trends"
              />
            )}
          </div>

          {/* Detailed Data Table */}
          <div className="bg-white rounded-3xl border border-fashion-border shadow-sm overflow-hidden">
            <div className="p-5 border-b border-fashion-border flex items-center justify-between">
              <div>
                <h3 className="font-serif text-base font-bold text-zinc-900">
                  Combined Trend Rankings Table
                </h3>
                <p className="text-xs text-zinc-500">
                  Click column headers to sort by metrics
                </p>
              </div>

              <span className="text-xs font-mono text-zinc-400 bg-cream-100 px-2.5 py-1 rounded-full">
                {rows.length} total trends
              </span>
            </div>

            {rows.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-cream-50/70 border-b border-zinc-200 text-zinc-500 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-4">Trend Name</th>
                      <th className="py-3 px-4">Dimension</th>

                      <th
                        onClick={() => toggleSort('image_percentage')}
                        className="py-3 px-4 text-right cursor-pointer hover:text-zinc-900"
                      >
                        <span className="inline-flex items-center gap-1 justify-end">
                          Image % <ArrowUpDown className="w-3 h-3" />
                        </span>
                      </th>

                      <th
                        onClick={() => toggleSort('sales_percentage')}
                        className="py-3 px-4 text-right cursor-pointer hover:text-zinc-900"
                      >
                        <span className="inline-flex items-center gap-1 justify-end">
                          Sales % <ArrowUpDown className="w-3 h-3" />
                        </span>
                      </th>

                      <th
                        onClick={() => toggleSort('combined_score')}
                        className="py-3 px-4 text-right cursor-pointer hover:text-zinc-900"
                      >
                        <span className="inline-flex items-center gap-1 justify-end">
                          Combined Score <ArrowUpDown className="w-3 h-3" />
                        </span>
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-zinc-100">
                    {rows.map((row, idx) => (
                      <tr key={row.id} className="hover:bg-cream-50/40 transition-colors">
                        <td className="py-3 px-4 font-mono font-medium text-zinc-400">
                          {idx + 1}
                        </td>

                        <td className="py-3 px-4 font-semibold text-zinc-900 capitalize">
                          {row.trend_name || row.category}
                        </td>

                        <td className="py-3 px-4 text-zinc-600 capitalize">
                          {row.dimension}
                        </td>

                        <td className="py-3 px-4 text-right font-mono text-zinc-700">
                          {row.image_percentage.toFixed(1)}%
                        </td>

                        <td className="py-3 px-4 text-right font-mono text-zinc-700">
                          {row.sales_percentage.toFixed(1)}%
                        </td>

                        <td className="py-3 px-4 text-right">
                          <span className="inline-block px-2.5 py-0.5 rounded-full font-mono text-xs font-bold bg-lavender-100 text-purple-700 border border-purple-200/80">
                            {row.combined_score.toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-zinc-400">
                No combined trends returned from the Flask backend endpoint.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
