import React from "react";
import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { TrendingUp, Users, Target, DollarSign, AlertCircle, Zap, CheckCircle } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const AnimatedNumber = ({ value, prefix = "", suffix = "" }) => {
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    const duration = 1000;
    const steps = 60;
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
    maximumFractionDigits: 0,
  }) : displayValue;

  return (
    <span>
      {prefix}{formattedValue}{suffix}
    </span>
  );
};

const KPICard = ({ title, value, icon: Icon, prefix = "", suffix = "", trend, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <Card className="p-6 bg-white shadow-soft border border-slate-100 hover:shadow-soft-md transition-all duration-300">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-inter font-semibold uppercase tracking-wider text-slate-500 mb-2">
              {title}
            </p>
            <div className="text-4xl font-manrope font-bold tracking-tighter text-indigo-600">
              <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
            </div>
            {trend && (
              <p className="text-xs text-slate-500 mt-2 font-inter">{trend}</p>
            )}
          </div>
          <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-indigo-600" />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

const InsightCard = ({ insight, delay = 0 }) => {
  const iconMap = {
    warning: AlertCircle,
    success: CheckCircle,
    info: Zap,
  };

  const colorMap = {
    warning: "border-l-4 border-l-orange-400 bg-orange-50",
    success: "border-l-4 border-l-green-400 bg-green-50",
    info: "border-l-4 border-l-blue-400 bg-blue-50",
  };

  const Icon = iconMap[insight.type] || Zap;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`p-4 rounded-lg ${colorMap[insight.type]} shadow-sm`}
      data-testid={`insight-${insight.type}`}
    >
      <div className="flex gap-3">
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <p className="text-sm font-inter text-slate-800 leading-relaxed">
          {insight.message}
        </p>
      </div>
    </motion.div>
  );
};

const ResultsPanel = ({ results, insights, inputs, loading, clientMode, scenarios }) => {
  if (!results) {
    return (
      <Card className="p-12 bg-white shadow-soft border border-slate-100">
        <div className="text-center">
          <p className="text-slate-500 font-inter">Configure your campaign to see results</p>
        </div>
      </Card>
    );
  }

  // Calculate channel comparison (using total values with frequency)
  const channels = ["Push", "Email", "SMS"];
  const channelCosts = {
    Push: 0.02,
    Email: 0.10,
    SMS: 0.25,
  };

  const channelComparison = channels.map((channel) => {
    // Step 1: Base metrics per send
    const clicks_per_send = inputs.audience_size * (inputs.ctr / 100);
    const conversions_per_send = clicks_per_send * (inputs.conversion_rate / 100);
    const revenue_per_send = conversions_per_send * inputs.aov;
    
    // Step 2: Apply frequency for totals
    const total_revenue = revenue_per_send * inputs.frequency;
    const cost = inputs.audience_size * channelCosts[channel] * inputs.frequency;
    const roi = ((total_revenue - cost) / cost * 100);
    
    return {
      channel,
      cost: Math.round(cost),
      revenue: Math.round(total_revenue),
      roi: Math.round(roi * 10) / 10,
    };
  });

  const bestChannel = [...channelComparison].sort((a, b) => b.roi - a.roi)[0];

  // Funnel data
  const funnelData = [
    { name: "Audience", value: inputs.audience_size, percentage: 100 },
    { name: "Clicks", value: results.clicks, percentage: (results.clicks / inputs.audience_size * 100).toFixed(1) },
    { name: "Conversions", value: results.conversions, percentage: (results.conversions / inputs.audience_size * 100).toFixed(2) },
    { name: "Revenue", value: results.revenue, percentage: null },
  ];

  // Revenue projection (using total revenue which already includes frequency)
  // results.revenue is already total_revenue (per week with frequency applied)
  const weeklyRevenue = results.revenue;
  const monthlyRevenue = weeklyRevenue * 4;
  const quarterlyRevenue = monthlyRevenue * 3;

  const projectionData = [
    { period: "Week 1", revenue: weeklyRevenue },
    { period: "Week 2", revenue: weeklyRevenue * 2 },
    { period: "Week 3", revenue: weeklyRevenue * 3 },
    { period: "Week 4", revenue: weeklyRevenue * 4 },
    { period: "Month 2", revenue: monthlyRevenue * 2 },
    { period: "Month 3", revenue: monthlyRevenue * 3 },
  ];

  // Cost breakdown
  const platformCost = results.cost * 0.10;
  const operationalCost = results.cost * 0.05;
  const messagingCost = results.cost - platformCost - operationalCost;

  const costBreakdown = [
    { name: "Messaging Cost", value: messagingCost, color: "hsl(243, 75%, 59%)" },
    { name: "Platform Cost", value: platformCost, color: "hsl(280, 65%, 60%)" },
    { name: "Operational Cost", value: operationalCost, color: "hsl(199, 89%, 48%)" },
  ];

  return (
    <div className="space-y-6" data-testid="results-panel">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Revenue"
          value={results.revenue}
          icon={DollarSign}
          prefix="₹"
          delay={0}
          data-testid="kpi-revenue"
        />
        <KPICard
          title="ROI"
          value={results.roi}
          icon={TrendingUp}
          suffix="%"
          delay={0.1}
          data-testid="kpi-roi"
        />
        <KPICard
          title="Conversions"
          value={results.conversions}
          icon={Target}
          delay={0.2}
          data-testid="kpi-conversions"
        />
        <KPICard
          title="Campaign Cost"
          value={results.cost}
          icon={Users}
          prefix="₹"
          delay={0.3}
          data-testid="kpi-cost"
        />
      </div>

      {/* Insights */}
      {insights && insights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 bg-white shadow-soft border border-slate-100">
            <h3 className="text-xl font-manrope font-semibold text-slate-800 mb-4">
              Key Insights
            </h3>
            <div className="space-y-3">
              {insights.map((insight, index) => (
                <InsightCard key={index} insight={insight} delay={0.5 + index * 0.1} />
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {!clientMode && (
        <>
          {/* Funnel Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-white shadow-soft border border-slate-100">
              <h3 className="text-xl font-manrope font-semibold text-slate-800 mb-4">
                Campaign Funnel
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={funnelData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(243, 75%, 59%)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(243, 75%, 59%)" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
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
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {funnelData.map((item, index) => (
                  <div key={index} className="text-center" data-testid={`funnel-${item.name.toLowerCase()}`}>
                    <p className="text-xs text-slate-500 font-inter mb-1">{item.name}</p>
                    <p className="text-lg font-manrope font-bold text-slate-800">
                      {item.name === "Revenue" ? `₹${item.value.toLocaleString()}` : item.value.toLocaleString()}
                    </p>
                    {item.percentage && (
                      <p className="text-xs text-slate-400">{item.percentage}%</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Channel Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="p-6 bg-white shadow-soft border border-slate-100">
              <h3 className="text-xl font-manrope font-semibold text-slate-800 mb-4">
                Channel Comparison
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={channelComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="channel" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="roi" fill="hsl(243, 75%, 59%)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-sm font-inter text-indigo-900">
                  <span className="font-semibold">✅ Best Channel:</span> {bestChannel.channel} delivers {bestChannel.roi}% ROI
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Revenue Projection & Cost Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Projection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Card className="p-6 bg-white shadow-soft border border-slate-100">
                <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-4">
                  Revenue Projection
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={projectionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="period" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                      formatter={(value) => `₹${value.toLocaleString()}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(160, 60%, 45%)"
                      strokeWidth={3}
                      dot={{ fill: "hsl(160, 60%, 45%)", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 font-inter">Monthly Revenue</span>
                    <span className="text-sm font-manrope font-semibold text-slate-800">
                      ₹{monthlyRevenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 font-inter">Quarterly Revenue</span>
                    <span className="text-sm font-manrope font-semibold text-slate-800">
                      ₹{quarterlyRevenue.toLocaleString()}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Cost Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Card className="p-6 bg-white shadow-soft border border-slate-100">
                <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-4">
                  Cost Breakdown
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={costBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {costBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `₹${value.toFixed(2)}`}
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          </div>
        </>
      )}

      {/* Client Mode: Simplified View */}
      {clientMode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-8 bg-white shadow-soft-md border border-slate-100">
            <h2 className="text-3xl font-manrope font-bold text-slate-900 mb-8 text-center">
              Campaign Performance Summary
            </h2>
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-base text-slate-600 font-inter leading-relaxed">
                  Out of <span className="font-semibold text-slate-900">{inputs.audience_size.toLocaleString()}</span> users,
                  approximately <span className="font-semibold text-slate-900">{results.clicks.toLocaleString()}</span> will click,
                  and <span className="font-semibold text-slate-900">{results.conversions.toLocaleString()}</span> will convert,
                  generating <span className="font-semibold text-indigo-600">₹{results.revenue.toLocaleString()}</span> in revenue.
                </p>
              </div>
              <div className="text-center pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500 mb-2 font-inter">Return on Investment</p>
                <p className="text-6xl font-manrope font-bold text-indigo-600">{results.roi.toFixed(1)}%</p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default ResultsPanel;
