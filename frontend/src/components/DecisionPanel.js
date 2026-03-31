import React from "react";
import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { TrendingUp, AlertCircle, CheckCircle, Zap, Lightbulb, ArrowRight } from "lucide-react";

const DecisionPanel = ({ metrics, insights, quickRecommendation, inputs }) => {
  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      {/* Quick Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-5 bg-gradient-to-br from-primary to-indigo-700 border-0 shadow-soft-md">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-manrope font-semibold text-white mb-2">
                Quick Recommendation
              </h3>
              <p className="text-sm text-white/90 font-inter leading-relaxed">
                {quickRecommendation}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Growth Levers (Marginal Gains) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-5 bg-white shadow-soft border border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-manrope font-semibold text-slate-900">
              Growth Levers
            </h3>
          </div>
          <p className="text-xs text-slate-500 font-inter mb-4">
            Marginal revenue gains from small improvements
          </p>

          <div className="space-y-3">
            {/* CTR Lever */}
            <div className={`p-3 rounded-lg border transition-all ${
              metrics.marginalGains.bestLever.name === 'CTR' 
                ? "border-primary bg-primary/5" 
                : "border-slate-200 bg-slate-50"
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-inter font-semibold text-slate-800">
                  +1% CTR
                </span>
                {metrics.marginalGains.bestLever.name === 'CTR' && (
                  <span className="text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded">
                    Best Lever
                  </span>
                )}
              </div>
              <p className="text-lg font-manrope font-bold text-primary">
                +₹{metrics.marginalGains.ctr.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-1">Additional revenue potential</p>
            </div>

            {/* Conversion Rate Lever */}
            <div className={`p-3 rounded-lg border transition-all ${
              metrics.marginalGains.bestLever.name === 'Conversion Rate' 
                ? "border-primary bg-primary/5" 
                : "border-slate-200 bg-slate-50"
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-inter font-semibold text-slate-800">
                  +0.5% Conversion
                </span>
                {metrics.marginalGains.bestLever.name === 'Conversion Rate' && (
                  <span className="text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded">
                    Best Lever
                  </span>
                )}
              </div>
              <p className="text-lg font-manrope font-bold text-primary">
                +₹{metrics.marginalGains.conversion.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-1">Additional revenue potential</p>
            </div>

            {/* AOV Lever */}
            <div className={`p-3 rounded-lg border transition-all ${
              metrics.marginalGains.bestLever.name === 'AOV' 
                ? "border-primary bg-primary/5" 
                : "border-slate-200 bg-slate-50"
            }`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-inter font-semibold text-slate-800">
                  +₹100 AOV
                </span>
                {metrics.marginalGains.bestLever.name === 'AOV' && (
                  <span className="text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded">
                    Best Lever
                  </span>
                )}
              </div>
              <p className="text-lg font-manrope font-bold text-primary">
                +₹{metrics.marginalGains.aov.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-1">Additional revenue potential</p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
            <p className="text-xs text-indigo-900 font-inter">
              💡 <span className="font-semibold">{metrics.marginalGains.bestLever.name}</span> has the highest impact potential
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Key Insights */}
      {insights && insights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-5 bg-white shadow-soft border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-manrope font-semibold text-slate-900">
                Key Insights
              </h3>
            </div>

            <div className="space-y-3">
              {insights.map((insight, index) => {
                const iconMap = {
                  warning: AlertCircle,
                  success: CheckCircle,
                  info: Zap,
                };

                const colorMap = {
                  warning: {
                    border: "border-l-4 border-l-amber-400",
                    bg: "bg-amber-50",
                    text: "text-amber-900",
                    badge: "bg-amber-100 text-amber-700",
                    icon: "text-amber-500",
                  },
                  success: {
                    border: "border-l-4 border-l-green-400",
                    bg: "bg-green-50",
                    text: "text-green-900",
                    badge: "bg-green-100 text-green-700",
                    icon: "text-green-500",
                  },
                  info: {
                    border: "border-l-4 border-l-blue-400",
                    bg: "bg-blue-50",
                    text: "text-blue-900",
                    badge: "bg-blue-100 text-blue-700",
                    icon: "text-blue-500",
                  },
                };

                const Icon = iconMap[insight.type] || Zap;
                const colors = colorMap[insight.type] || colorMap.info;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className={`p-4 rounded-lg ${colors.border} ${colors.bg}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${colors.icon}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className={`text-sm font-inter font-semibold ${colors.text}`}>
                            {insight.title}
                          </h4>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${colors.badge}`}>
                            {insight.priority}
                          </span>
                        </div>
                        <p className={`text-sm ${colors.text} font-inter leading-relaxed mb-2`}>
                          {insight.message}
                        </p>
                        {insight.explanation && (
                          <p className="text-xs text-slate-600 font-inter mb-2">
                            <span className="font-semibold">Why:</span> {insight.explanation}
                          </p>
                        )}
                        {insight.action && (
                          <div className="flex items-start gap-2 mt-2 pt-2 border-t border-slate-200">
                            <ArrowRight className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-slate-700 font-inter">
                              <span className="font-semibold">Action:</span> {insight.action}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Assumptions Reminder */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-4 bg-slate-50 border border-slate-200">
          <p className="text-xs text-slate-600 font-inter leading-relaxed">
            <span className="font-semibold">Note:</span> All projections are based on assumed CTR ({inputs.ctr}%), 
            conversion rate ({inputs.conversion_rate}%), and campaign frequency ({inputs.frequency}× per week). 
            Actual results may vary.
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default DecisionPanel;
