import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, Award, Flame } from 'lucide-react';
import { GlassCard } from '@/app/components/GlassCard';

const weeklyData = [
  { day: 'Mon', intake: 2200 },
  { day: 'Tue', intake: 2500 },
  { day: 'Wed', intake: 1800 },
  { day: 'Thu', intake: 2600 },
  { day: 'Fri', intake: 2400 },
  { day: 'Sat', intake: 2100 },
  { day: 'Sun', intake: 2300 },
];

const monthlyData = [
  { week: 'W1', intake: 16800 },
  { week: 'W2', intake: 17500 },
  { week: 'W3', intake: 16200 },
  { week: 'W4', intake: 17100 },
];

export function Stats() {
  return (
    <div className="min-h-full px-5 pt-12 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-extralight text-gray-800 mb-2">Your Stats</h1>
        <p className="text-gray-600">Track your hydration progress</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <GlassCard className="p-4" transition={{ delay: 0.1 }}>
          <TrendingUp className="w-6 h-6 text-cyan-500 mb-2" />
          <div className="text-xl font-semibold text-gray-800">2.3L</div>
          <div className="text-xs text-gray-600">Avg/day</div>
        </GlassCard>
        <GlassCard className="p-4" transition={{ delay: 0.2 }}>
          <Award className="w-6 h-6 text-yellow-500 mb-2" />
          <div className="text-xl font-semibold text-gray-800">2.6L</div>
          <div className="text-xs text-gray-600">Best day</div>
        </GlassCard>
        <GlassCard className="p-4" transition={{ delay: 0.3 }}>
          <Flame className="w-6 h-6 text-orange-500 mb-2" />
          <div className="text-xl font-semibold text-gray-800">7</div>
          <div className="text-xs text-gray-600">Days</div>
        </GlassCard>
      </div>

      {/* Weekly Chart */}
      <GlassCard className="mb-6" transition={{ delay: 0.4 }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">This Week</h3>
          <span className="text-sm text-gray-600">Daily intake</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={weeklyData}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar dataKey="intake" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Monthly Overview */}
      <GlassCard transition={{ delay: 0.5 }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">This Month</h3>
          <span className="text-sm text-gray-600">Weekly totals</span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyData}>
            <defs>
              <linearGradient id="monthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar dataKey="intake" fill="url(#monthGradient)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}
