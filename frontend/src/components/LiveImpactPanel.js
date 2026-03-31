import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "./ui/card";
import { TrendingUp, Users, Target, DollarSign, ArrowUp, ArrowDown } from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

const AnimatedNumber = ({ value, prefix = "", suffix = "", highlight = false }) => {
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    const duration = 800;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const formattedValue = typeof displayValue === 'number' ? displayValue.toLocaleString('en-IN', {
    maximumFractionDigits: displayValue >= 100 ? 0 : 1,
  }) : displayValue;

  return (
    <motion.span
      animate={highlight ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.3 }}
    >
      {prefix}{formattedValue}{suffix}
    </motion.span>
  );
};

const KPICard = ({ title, value, icon: Icon, prefix = "", suffix = "", trend, delay = 0, highlight = false, delta = null }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Card className={`p-5 bg-white border transition-all duration-300 ${
        highlight 
          ? "border-primary shadow-soft-md ring-2 ring-primary/20" 
          : "border-slate-100 shadow-soft hover:shadow-soft-md"
      }`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <p className="text-xs font-inter font-semibold uppercase tracking-wider text-slate-500 mb-2">
              {title}
            </p>
            <div className="text-3xl sm:text-4xl font-manrope font-bold tracking-tight text-slate-900">
              <AnimatedNumber value={value} prefix={prefix} suffix={suffix} highlight={highlight} />
            </div>
            {delta !== null && delta !== 0 && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center gap-1 mt-2 text-xs font-medium ${
                  delta > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {delta > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                <span>{delta > 0 ? "+" : ""}{prefix}{Math.abs(delta).toLocaleString()}{suffix}</span>
              </motion.div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            highlight ? "bg-primary/10" : "bg-slate-50"
          }`}>
            <Icon className={`w-6 h-6 ${highlight ? "text-primary" : "text-slate-600"}`} />
          </div>
        </div>
        {trend && (
          <p className="text-xs text-slate-500 font-inter">{trend}</p>
        )}
      </Card>
    </motion.div>
  );
};

const LiveImpactPanel = ({ metrics, inputs, deltas, changedField, clientMode = false }) => {
  // Determine which KPIs to highlight based on changed field
  const highlightClicks = changedField === "ctr" || changedField === "audience_size" || changedField === "frequency";
  const highlightConversions = changedField === "conversion_rate" || changedField === "ctr" || changedField === "frequency";
  const highlightRevenue = changedField === "aov" || changedField === "conversion_rate" || changedField === "ctr" || changedField === "frequency";
  const highlightCost = changedField === "channel" || changedField === "audience_size" || changedField === "frequency";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-manrope font-bold text-slate-900">
            Live Campaign Impact
          </h2>
          <p className="text-sm text-slate-500 font-inter mt-1">
            Real-time projections based on your inputs
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <KPICard
          title="Total Revenue"
          value={metrics.total_revenue}
          icon={DollarSign}
          prefix="₹"
          delay={0}
          highlight={highlightRevenue}
          delta={deltas?.revenue}
          data-testid="kpi-revenue"
        />
        <KPICard
          title="ROI"
          value={metrics.roi}
          icon={TrendingUp}
          suffix="%"
          delay={0.05}
          highlight={false}
          delta={deltas?.roi}
          data-testid="kpi-roi"
        />
        <KPICard
          title="Conversions"
          value={metrics.total_conversions}
          icon={Target}
          delay={0.1}
          highlight={highlightConversions}
          delta={deltas?.conversions}
          data-testid="kpi-conversions"
        />
        <KPICard
          title="Campaign Cost"
          value={metrics.total_cost}
          icon={Users}
          prefix="₹"
          delay={0.15}
          highlight={highlightCost}
          data-testid="kpi-cost"
        />
      </div>

      {/* Compact Funnel */}
      {!clientMode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 bg-white shadow-soft border border-slate-100">
            <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-4">
              Campaign Funnel
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={metrics.funnelData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(243, 75%, 59%)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(243, 75%, 59%)" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="stage" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(243, 75%, 59%)"
                  strokeWidth={2}
                  fill="url(#colorValue)"
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
            
            {/* Funnel Metrics */}
            <div className="grid grid-cols-4 gap-3 mt-4">
              {metrics.funnelData.map((item, index) => (
                <div key={index} className="text-center">
                  <p className="text-xs text-slate-500 font-inter mb-1">{item.stage}</p>
                  <p className="text-base font-manrope font-bold text-slate-800">
                    {item.stage === "Revenue" ? `₹${item.value.toLocaleString()}` : item.value.toLocaleString()}
                  </p>
                  {item.percentage && (
                    <p className="text-xs text-slate-400 mt-0.5">{item.percentage}%</p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Inline Channel Comparison */}
      {!clientMode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-white shadow-soft border border-slate-100">
            <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-4">
              Channel Comparison
            </h3>
            
            {/* Comparison Chart */}
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={metrics.channelComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="channel" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar dataKey="roi" fill="hsl(243, 75%, 59%)" radius={[6, 6, 0, 0]} animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>

            {/* Best Channel Highlight */}
            <div className="mt-4 p-3 bg-green-50 border border-green-100 rounded-lg">
              <p className="text-sm font-inter text-green-900">
                <span className="font-semibold">✅ Best Channel:</span> {metrics.bestChannel.channel} delivers {metrics.bestChannel.roi.toFixed(0)}% ROI
              </p>
            </div>

            {/* Detailed Comparison Table */}
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-3 font-inter font-semibold text-slate-700">Channel</th>
                    <th className="text-right p-3 font-inter font-semibold text-slate-700">ROI</th>
                    <th className="text-right p-3 font-inter font-semibold text-slate-700">Revenue</th>
                    <th className="text-right p-3 font-inter font-semibold text-slate-700">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.channelComparison.map((channel, index) => (
                    <tr 
                      key={index} 
                      className={`border-t border-slate-100 ${
                        channel.channel === metrics.bestChannel.channel 
                          ? "bg-green-50" 
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <td className="p-3 font-inter text-slate-900">
                        {channel.channel}
                        {channel.channel === metrics.bestChannel.channel && (
                          <span className="ml-2 text-xs text-green-600">⭐ Best</span>
                        )}
                      </td>
                      <td className="p-3 text-right font-mono text-slate-900">{channel.roi.toFixed(1)}%</td>
                      <td className="p-3 text-right font-mono text-slate-900">₹{channel.revenue.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-600">₹{channel.cost.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Client Mode - Simplified View */}
      {clientMode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-10 bg-white shadow-soft-md border border-slate-100">
            <h2 className="text-3xl font-manrope font-bold text-slate-900 mb-8 text-center">
              Campaign Performance Summary
            </h2>
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-lg text-slate-700 font-inter leading-relaxed">
                  Out of <span className="font-semibold text-slate-900">{(inputs.audience_size * inputs.frequency).toLocaleString()}</span> total message sends,
                  approximately <span className="font-semibold text-slate-900">{metrics.total_clicks.toLocaleString()}</span> will click,
                  and <span className="font-semibold text-slate-900">{metrics.total_conversions.toLocaleString()}</span> will convert,
                  generating <span className="font-semibold text-primary">₹{metrics.total_revenue.toLocaleString()}</span> in revenue.
                </p>
              </div>
              <div className="text-center pt-8 border-t border-slate-200">
                <p className="text-sm text-slate-500 mb-3 font-inter">Return on Investment</p>
                <p className="text-7xl font-manrope font-bold text-primary">{metrics.roi.toFixed(1)}%</p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default LiveImpactPanel;
