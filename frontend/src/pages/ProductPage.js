import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Lightbulb, GitCompare, TrendingUp, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const ProductPage = () => {
  const modules = [
    {
      icon: BarChart3,
      title: "Campaign Simulator",
      description: "Predict campaign performance before launch with real-time ROI calculations",
      features: [
        "Multi-channel support (Push, Email, SMS)",
        "Adjustable parameters (audience, CTR, conversion rate, AOV)",
        "Instant calculation of clicks, conversions, revenue, and ROI",
        "Frequency modeling for campaign cadence",
      ],
      useCase: "Perfect for: Pre-campaign planning, budget allocation, and stakeholder presentations",
    },
    {
      icon: Lightbulb,
      title: "Insight Engine",
      description: "Get intelligent, rule-based recommendations tailored to your campaign",
      features: [
        "Performance diagnostics (low CTR/conversion warnings)",
        "Revenue opportunity identification",
        "Cost efficiency analysis",
        "Channel recommendation system",
      ],
      useCase: "Perfect for: Campaign optimization, identifying growth levers, and improving conversion",
    },
    {
      icon: GitCompare,
      title: "Scenario Comparison",
      description: "Save unlimited scenarios and compare strategies side-by-side",
      features: [
        "Unlimited scenario storage",
        "Visual ROI comparison charts",
        "Best channel highlighting",
        "Quick scenario switching",
      ],
      useCase: "Perfect for: A/B strategy planning, channel selection, and frequency optimization",
    },
    {
      icon: TrendingUp,
      title: "Revenue Forecasting",
      description: "Project revenue impact over weeks, months, and quarters",
      features: [
        "Weekly revenue tracking",
        "Monthly and quarterly projections",
        "Cost breakdown analysis",
        "Dynamic funnel visualization",
      ],
      useCase: "Perfect for: Long-term planning, executive reporting, and growth forecasting",
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-manrope font-bold text-slate-900 mb-6">
              Built for decision-making,
              <br />
              <span className="text-primary">not just reporting</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 font-inter max-w-3xl mx-auto mb-8">
              RevLift combines simulation, insights, and forecasting into one powerful platform
            </p>
            <Link to="/simulator">
              <Button size="lg" className="bg-primary hover:bg-indigo-700">
                Try It Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Product Modules */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-20">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <module.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-slate-900 mb-4">
                    {module.title}
                  </h2>
                  <p className="text-lg text-slate-600 font-inter mb-8">
                    {module.description}
                  </p>
                  <div className="space-y-3 mb-8">
                    {module.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700 font-inter">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
                    <p className="text-sm text-indigo-900 font-inter">
                      <span className="font-semibold">Use case:</span> {module.useCase}
                    </p>
                  </div>
                </div>

                {/* Visual Mock */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <Card className="p-8 bg-gradient-to-br from-slate-50 to-white border border-slate-200 shadow-soft">
                    <div className="space-y-4">
                      <div className="h-12 bg-primary/10 rounded-lg animate-pulse"></div>
                      <div className="h-32 bg-indigo-50 rounded-lg flex items-center justify-center">
                        <module.icon className="w-16 h-16 text-primary/30" />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-20 bg-slate-100 rounded-lg"></div>
                        <div className="h-20 bg-slate-100 rounded-lg"></div>
                        <div className="h-20 bg-slate-100 rounded-lg"></div>
                      </div>
                      <div className="h-24 bg-gradient-to-r from-primary/5 to-indigo-50 rounded-lg"></div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-white mb-6">
            Ready to optimize your campaigns?
          </h2>
          <p className="text-lg text-indigo-100 font-inter mb-8">
            Start running simulations and making data-driven decisions today
          </p>
          <Link to="/simulator">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-slate-100">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProductPage;
