
import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';

import {
  RefreshCw,
  TrendingUp,
  Calendar,
  BarChart2
} from 'lucide-react';

import apiService from '../services/api';

import {
  LoadingState,
  ErrorState,
  EmptyState,
  SectionHeader
} from '../components/common/FeedbackStates';

export const HmSalesAnalysis = () => {
  const [salesData, setSalesData] = useState(null);
  const [monthlySales, setMonthlySales] = useState(null);
  const [growthData, setGrowthData] = useState(null);
  const [comparisons, setComparisons] = useState(null);
  const [popularity, setPopularity] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all H&M sales data
  const fetchAllSalesData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [
        salesRes,
        monthlyRes,
        growthRes,
        compRes,
        popRes
      ] = await Promise.allSettled([
        apiService.getHmSales(),
        apiService.getHmMonthlySales(),
        apiService.getHmGrowth(),
        apiService.getHmComparisons(),
        apiService.getHmPopularity()
      ]);

      if (salesRes.status === 'fulfilled') {
        setSalesData(salesRes.value);
      }

      if (monthlyRes.status === 'fulfilled') {
        setMonthlySales(monthlyRes.value);
      }

      if (growthRes.status === 'fulfilled') {
        setGrowthData(growthRes.value);
      }

      if (compRes.status === 'fulfilled') {
        setComparisons(compRes.value);
      }

      if (popRes.status === 'fulfilled') {
        setPopularity(popRes.value);
      }

      const allFailed = [
        salesRes,
        monthlyRes,
        growthRes,
        compRes,
        popRes
      ].every((result) => result.status === 'rejected');

      if (allFailed) {
        throw new Error(
          'All H&M sales endpoints returned errors or server is unreachable.'
        );
      }

    } catch (err) {
      setError(
        err.message || 'Failed to load H&M sales analysis.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllSalesData();
  }, []);

  // Prepare monthly sales chart data
  
  const getMonthlyChartData = () => {
    if (!monthlySales) return [];

    if (Array.isArray(monthlySales)) {
      return monthlySales.map((item, idx) => ({
        month: `${item.month || `M${idx + 1}`} - ${item.label || ''}`,

        sales: Number(
          item.purchase_records ??
          item.sales ??
          item.revenue ??
          item.total ??
          item.count ??
          0
        ),

        units: Number(
          item.units ??
          item.quantity ??
          0
        )
      }));
    }

    if (typeof monthlySales === 'object') {
      return Object.entries(monthlySales).map(([key, value]) => ({
        month: key,

        sales: Number(
          typeof value === 'number'
            ? value
            : value.purchase_records ??
              value.sales ??
              value.revenue ??
              value.count ??
              0
        )
      }));
    }

    return [];
  };


  // Prepare monthly growth chart data
  const getGrowthChartData = () => {
    if (!growthData) return [];

    if (Array.isArray(growthData)) {
      return growthData.map((item, idx) => ({
        month:
          item.month ||
          item.period ||
          `M${idx + 1}`,

        // FIX: Backend sends growth_percentage
        growth_rate: Number(
          item.growth_percentage ??
          item.growth_rate ??
          item.growth ??
          item.pct_change ??
          0
        ),

        label: item.label || '',
        dimension: item.dimension || ''
      }));
    }

    if (typeof growthData === 'object') {
      return Object.entries(growthData).map(([key, value]) => ({
        month: key,

        growth_rate:
          typeof value === 'number'
            ? value
            : Number(
                value.growth_percentage ??
                value.growth_rate ??
                value.growth ??
                value.rate ??
                0
              )
      }));
    }

    return [];
  };

  // Prepare popularity chart data
  const getPopularityChartData = () => {
    if (!popularity) return [];

    if (Array.isArray(popularity)) {
      return popularity.slice(0, 10).map((item, idx) => ({
        name:
          item.category ||
          item.label ||
          item.name ||
          item.item ||
          `Item ${idx + 1}`,

        score: Number(
          item.popularity_score ??
          item.score ??
          item.popularity ??
          0
        )
      }));
    }

    if (typeof popularity === 'object') {
      return Object.entries(popularity)
        .slice(0, 10)
        .map(([key, value]) => ({
          name: key,

          score:
            typeof value === 'number'
              ? value
              : Number(
                  value.popularity_score ??
                  value.score ??
                  value.popularity ??
                  0
                )
        }));
    }

    return [];
  };

  const monthlyList = getMonthlyChartData();
  const growthList = getGrowthChartData();
  const popularityList = getPopularityChartData();

  // Calculate highest positive growth rate
  const validGrowthRates = growthList
    .map((item) => item.growth_rate)
    .filter((value) => Number.isFinite(value));

  const peakGrowthRate =
    validGrowthRates.length > 0
      ? Math.max(...validGrowthRates)
      : null;

  // Calculate H&M record count
  const salesRecordCount = Array.isArray(salesData)
    ? salesData.length
    : salesData?.total_records ??
      salesData?.length ??
      (salesData ? Object.keys(salesData).length : 0);

  return (
    <div className="space-y-8 animate-fadeIn">

      {/* Page Header */}
      <SectionHeader
        title="H&M Sales & Growth Analysis"
        subtitle="Commercial performance metrics, monthly sales turnover, growth percentages, and customer popularity indicators."
        badge="Historical Transactions"
        action={
          <button
            onClick={fetchAllSalesData}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-fashion-border rounded-lg text-zinc-700 hover:bg-cream-100 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
            Refresh Sales Data
          </button>
        }
      />

      {loading ? (
        <LoadingState message="Fetching H&M commercial sales, monthly growth, and popularity indexes..." />
      ) : error &&
        monthlyList.length === 0 &&
        growthList.length === 0 &&
        popularityList.length === 0 ? (

        <ErrorState
          message={error}
          onRetry={fetchAllSalesData}
        />

      ) : (

        <div className="space-y-8">

          {/* Performance Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Total Records */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs uppercase font-semibold tracking-wider">
                  H&M Total Records
                </span>
                <Calendar className="w-4 h-4 text-purple-600" />
              </div>

              <div className="text-2xl font-bold font-serif text-zinc-900">
                {salesRecordCount}
              </div>

              <p className="text-xs text-zinc-500 mt-1">
                Transactions analyzed
              </p>
            </div>

            {/* Tracked Months */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs uppercase font-semibold tracking-wider">
                  Tracked Months
                </span>
                <Calendar className="w-4 h-4 text-blue-600" />
              </div>

              <div className="text-2xl font-bold font-serif text-zinc-900">
                {monthlyList.length}
              </div>

              <p className="text-xs text-zinc-500 mt-1">
                Monthly cycles aggregated
              </p>
            </div>

            {/* Peak Growth Rate */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs uppercase font-semibold tracking-wider">
                  Peak Growth Rate
                </span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>

              <div className="text-2xl font-bold font-serif text-zinc-900">
                {peakGrowthRate !== null
                  ? `${peakGrowthRate.toFixed(1)}%`
                  : 'N/A'}
              </div>

              <p className="text-xs text-zinc-500 mt-1">
                Highest recorded expansion
              </p>
            </div>

            {/* Popular Items */}
            <div className="bg-white p-5 rounded-2xl border border-fashion-border shadow-sm">
              <div className="flex items-center justify-between text-zinc-500 mb-2">
                <span className="text-xs uppercase font-semibold tracking-wider">
                  Popular Items
                </span>
                <BarChart2 className="w-4 h-4 text-amber-600" />
              </div>

              <div className="text-2xl font-bold font-serif text-zinc-900">
                {popularityList.length}
              </div>

              <p className="text-xs text-zinc-500 mt-1">
                Indexed fashion items
              </p>
            </div>

          </div>

          {/* Monthly Sales Distribution */}
          <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">

            <div>
              <h3 className="font-serif text-lg font-bold text-zinc-900">
                Monthly Sales Distribution
              </h3>

              <p className="text-xs text-zinc-500">
                Monthly aggregate transaction volume from{' '}
                <code className="bg-cream-100 px-1 py-0.5 rounded">
                  /api/hm-monthly-sales
                </code>
              </p>
            </div>

            {monthlyList.length > 0 ? (
              <div className="h-72 w-full pt-4">

                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={monthlyList}
                    margin={{
                      top: 10,
                      right: 20,
                      left: 0,
                      bottom: 10
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="salesGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#7346D1"
                          stopOpacity={0.4}
                        />

                        <stop
                          offset="95%"
                          stopColor="#7346D1"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#F0ECE1"
                    />

                    <XAxis
                      dataKey="month"
                      tick={{
                        fill: '#71717A',
                        fontSize: 11
                      }}
                    />

                    <YAxis
                      tick={{
                        fill: '#71717A',
                        fontSize: 11
                      }}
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

                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#7346D1"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#salesGrad)"
                      name="Monthly Sales"
                    />

                  </AreaChart>
                </ResponsiveContainer>

              </div>
            ) : (
              <EmptyState
                title="No monthly sales records"
                message="Endpoint /api/hm-monthly-sales returned empty."
              />
            )}

          </div>

          {/* Growth and Popularity Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Monthly Growth */}
            <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">

              <div>
                <h3 className="font-serif text-base font-bold text-zinc-900">
                  Monthly Growth Velocity
                </h3>

                <p className="text-xs text-zinc-500">
                  Percentage month-over-month sales growth (
                  <code className="bg-cream-100 px-1 py-0.5 rounded">
                    /api/hm-growth
                  </code>
                  )
                </p>
              </div>

              {growthList.length > 0 ? (
                <div className="h-72 w-full pt-2">

                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={growthList}
                      margin={{
                        top: 10,
                        right: 20,
                        left: -10,
                        bottom: 10
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#F0ECE1"
                      />

                      <XAxis
                        dataKey="month"
                        tick={{
                          fill: '#71717A',
                          fontSize: 11
                        }}
                      />

                      <YAxis
                        tick={{
                          fill: '#71717A',
                          fontSize: 11
                        }}
                        unit="%"
                      />

                      <Tooltip
                        formatter={(value) => [
                          `${Number(value).toFixed(2)}%`,
                          'Growth Rate'
                        ]}
                        contentStyle={{
                          backgroundColor: '#18181B',
                          borderRadius: '8px',
                          color: '#fff',
                          border: 'none',
                          fontSize: '12px'
                        }}
                      />

                      <Bar
                        dataKey="growth_rate"
                        fill="#10B981"
                        radius={[4, 4, 0, 0]}
                        name="Growth Rate %"
                      />

                    </BarChart>
                  </ResponsiveContainer>

                </div>
              ) : (
                <EmptyState
                  title="No growth rate data"
                  message="Endpoint /api/hm-growth returned no growth series."
                />
              )}

            </div>

            {/* Popularity Scores */}
            <div className="bg-white p-6 rounded-3xl border border-fashion-border shadow-sm space-y-4">

              <div>
                <h3 className="font-serif text-base font-bold text-zinc-900">
                  H&M Category Popularity Scores
                </h3>

                <p className="text-xs text-zinc-500">
                  Computed ranking index from{' '}
                  <code className="bg-cream-100 px-1 py-0.5 rounded">
                    /api/hm-popularity
                  </code>
                </p>
              </div>

              {popularityList.length > 0 ? (
                <div className="h-72 w-full pt-2">

                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={popularityList}
                      layout="vertical"
                      margin={{
                        top: 10,
                        right: 20,
                        left: 40,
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
                        tick={{
                          fill: '#71717A',
                          fontSize: 11
                        }}
                      />

                      <YAxis
                        type="category"
                        dataKey="name"
                        tick={{
                          fill: '#71717A',
                          fontSize: 11
                        }}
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
                        dataKey="score"
                        fill="#D4AF37"
                        radius={[0, 6, 6, 0]}
                        name="Popularity Score"
                      />

                    </BarChart>
                  </ResponsiveContainer>

                </div>
              ) : (
                <EmptyState
                  title="No popularity scores"
                  message="Endpoint /api/hm-popularity returned empty."
                />
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
