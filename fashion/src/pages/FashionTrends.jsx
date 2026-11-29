
import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid
} from 'recharts';
import {
  RefreshCw, Palette, Shirt, Sparkles
} from 'lucide-react';
import apiService from '../services/api';
import {
  LoadingState, ErrorState, EmptyState, SectionHeader
} from '../components/common/FeedbackStates';

const PASTEL_PALETTE = [
  '#7346D1', '#9370DB', '#B39DDB', '#D1C4E9',
  '#A7C7E7', '#C1E1C1', '#FDFD96', '#FFB7B2',
  '#FFDAC1', '#E2D4C9'
];

export const FashionTrends = () => {
  const [trendsData, setTrendsData] = useState(null);
  const [fashionpediaData, setFashionpediaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [trendsRes, fpRes] = await Promise.allSettled([
        apiService.getTrends(),
        apiService.getFashionpediaData()
      ]);

      if (trendsRes.status === 'fulfilled') {
        setTrendsData(trendsRes.value);
      }

      if (fpRes.status === 'fulfilled') {
        setFashionpediaData(fpRes.value);
      }

      if (
        trendsRes.status === 'rejected' &&
        fpRes.status === 'rejected'
      ) {
        throw new Error(
          trendsRes.reason?.message ||
          'Failed to load fashion trend datasets'
        );
      }

    } catch (err) {
      setError(err.message || 'Error fetching fashion trends.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Extract categories, patterns and colours from API records
  const normalizeData = () => {
    const categories = [];
    const patterns = [];
    const colours = [];

    const source = trendsData;

    if (!source) {
      return { categories, patterns, colours };
    }

    // Handle direct arrays and wrapped API responses
    const records = Array.isArray(source)
      ? source
      : source.trends ||
        source.data ||
        source.records ||
        [];

    records.forEach((item) => {
      const trendName = String(item.trend_name || '').trim();
      const value = Number(item.popularity_score || 0);

      if (!trendName || value <= 0) return;

      if (trendName.toLowerCase().startsWith('type:')) {
        categories.push({
          name: trendName.replace(/^type:\s*/i, ''),
          value
        });
      }

      else if (trendName.toLowerCase().startsWith('pattern:')) {
        patterns.push({
          name: trendName.replace(/^pattern:\s*/i, ''),
          value
        });
      }

      else if (trendName.toLowerCase().startsWith('colour:')) {
        colours.push({
          name: trendName.replace(/^colour:\s*/i, ''),
          value
        });
      }
    });

    // Sort from highest to lowest popularity
    categories.sort((a, b) => b.value - a.value);
    patterns.sort((a, b) => b.value - a.value);
    colours.sort((a, b) => b.value - a.value);

    return { categories, patterns, colours };
  };

  const { categories, patterns, colours } = normalizeData();

  return (
    <div className="space-y-8 animate-fadeIn">

      <SectionHeader
        title="Fashion Trends Visual Analysis"
        subtitle="Distribution of detected clothing categories, pattern prints, and colour palettes extracted via CLIP from Fashionpedia datasets."
        badge="CLIP Vision AI"
        action={
          <button
            onClick={fetchData}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-fashion-border rounded-lg text-zinc-700 hover:bg-cream-100 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
            Refresh Trends
          </button>
        }
      />

      {loading ? (
        <LoadingState message="Analyzing fashion image distributions..." />
      ) : error &&
        categories.length === 0 &&
        patterns.length === 0 &&
        colours.length === 0 ? (

        <ErrorState message={error} onRetry={fetchData} />

      ) : (

        <div className="space-y-8">

          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Clothing Category Card */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Shirt className="w-4 h-4" />
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Top Clothing Categories
                  </h4>

                  <p className="text-sm font-bold text-zinc-900 font-serif">
                    {categories.length > 0
                      ? categories[0].name
                      : 'Awaiting data'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-500">
                {categories.length} distinct categories identified in current dataset run.
              </p>
            </div>

            {/* Pattern Card */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Dominant Pattern
                  </h4>

                  <p className="text-sm font-bold text-zinc-900 font-serif">
                    {patterns.length > 0
                      ? patterns[0].name
                      : 'Awaiting data'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-500">
                {patterns.length} pattern types classified by visual zero-shot prompts.
              </p>
            </div>

            {/* Colour Card */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Palette className="w-4 h-4" />
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Primary Palette
                  </h4>

                  <p className="text-sm font-bold text-zinc-900 font-serif">
                    {colours.length > 0
                      ? colours[0].name
                      : 'Awaiting data'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-500">
                {colours.length} extracted colour clusters across apparel items.
              </p>
            </div>

          </div>

          {/* Clothing Category Distribution */}
          <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">

            <div>
              <h3 className="font-serif text-lg font-bold text-zinc-900">
                Clothing Category Distribution
              </h3>

              <p className="text-xs text-zinc-500">
                Frequency and distribution of apparel silhouettes from{' '}
                <code className="bg-cream-100 px-1 py-0.5 rounded">
                  /api/trends
                </code>
              </p>
            </div>

            {categories.length > 0 ? (
              <div className="h-80 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={categories}
                    margin={{
                      top: 10,
                      right: 20,
                      left: -10,
                      bottom: 25
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#F0ECE1"
                    />

                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#71717A', fontSize: 11 }}
                      angle={-25}
                      textAnchor="end"
                      interval={0}
                    />

                    <YAxis
                      tick={{ fill: '#71717A', fontSize: 11 }}
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181B',
                        borderRadius: '8px',
                        color: '#fff',
                        border: 'none',
                        fontSize: '12px'
                      }}
                      itemStyle={{ color: '#C7B5F0' }}
                    />

                    <Bar
                      dataKey="value"
                      fill="#7346D1"
                      radius={[6, 6, 0, 0]}
                      name="Popularity Score (%)"
                    />

                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState
                title="No category distribution data"
                message="Category records are not available."
              />
            )}

          </div>

          {/* Pattern and Colour Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Pattern Distribution */}
            <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">

              <div>
                <h3 className="font-serif text-base font-bold text-zinc-900">
                  Pattern Distribution
                </h3>

                <p className="text-xs text-zinc-500">
                  Solid, floral, striped, checked, and graphic motif ratios
                </p>
              </div>

              {patterns.length > 0 ? (
                <div className="h-72 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>

                      <Pie
                        data={patterns}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        innerRadius={45}
                        paddingAngle={3}
                        label={({ name, percent }) =>
                          `${name} (${(percent * 100).toFixed(0)}%)`
                        }
                      >
                        {patterns.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={PASTEL_PALETTE[index % PASTEL_PALETTE.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#18181B',
                          borderRadius: '8px',
                          color: '#fff',
                          border: 'none',
                          fontSize: '12px'
                        }}
                      />

                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState
                  title="No pattern breakdown"
                  message="Pattern records are not available."
                />
              )}

            </div>

            {/* Colour Distribution */}
            <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">

              <div>
                <h3 className="font-serif text-base font-bold text-zinc-900">
                  Clothing Colour Distribution
                </h3>

                <p className="text-xs text-zinc-500">
                  Dominant color shades extracted across fashion garments
                </p>
              </div>

              {colours.length > 0 ? (
                <div className="h-72 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={colours}
                      layout="vertical"
                      margin={{
                        top: 10,
                        right: 20,
                        left: 30,
                        bottom: 5
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        horizontal={false}
                        stroke="#F0ECE1"
                      />

                      <XAxis
                        type="number"
                        tick={{ fill: '#71717A', fontSize: 11 }}
                      />

                      <YAxis
                        type="category"
                        dataKey="name"
                        tick={{ fill: '#71717A', fontSize: 11 }}
                      />

                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#18181B',
                          borderRadius: '8px',
                          color: '#fff',
                          border: 'none',
                          fontSize: '12px'
                        }}
                      />

                      <Bar
                        dataKey="value"
                        fill="#9370DB"
                        radius={[0, 6, 6, 0]}
                        name="Popularity Score (%)"
                      />

                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState
                  title="No colour breakdown"
                  message="Colour records are not available."
                />
              )}

            </div>

          </div>

        </div>
      )}

      <div className="text-xs text-zinc-400 text-center">
        © Automatic System for Detecting Trends in Fashion — College Capstone Project
      </div>

    </div>
  );
};
