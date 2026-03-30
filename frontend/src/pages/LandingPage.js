import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Target, Zap, Users, CheckCircle, BarChart3, Eye, GitCompare } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const LandingPage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-manrope font-bold text-slate-900 leading-tight mb-6">
              Predict and optimize{" "}
              <span className="text-primary">campaign ROI</span> before you spend a single rupee
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 font-inter leading-relaxed mb-10 max-w-3xl mx-auto">
              RevLift helps marketing teams simulate, compare, and improve campaign performance with data-driven insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/simulator">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-indigo-700 text-base px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                  data-testid="hero-cta-primary"
                >
                  Run Simulation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/demo">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 py-6 border-2 hover:bg-slate-50"
                  data-testid="hero-cta-secondary"
                >
                  View Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="text-center">
              <div className="text-4xl font-manrope font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-slate-600 font-inter">Growth teams</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-manrope font-bold text-primary mb-2">₹50Cr+</div>
              <div className="text-sm text-slate-600 font-inter">Simulated revenue impact</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-manrope font-bold text-primary mb-2">3x</div>
              <div className="text-sm text-slate-600 font-inter">Faster decision-making</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-slate-900 mb-4">
              Stop guessing. Start optimizing.
            </h2>
            <p className="text-lg text-slate-600 font-inter max-w-2xl mx-auto">
              Traditional campaign planning relies on gut feeling and outdated benchmarks
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Campaign ROI is unpredictable before launch",
                description: "Teams invest heavily without knowing expected returns",
              },
              {
                icon: Target,
                title: "Teams rely on guesswork and past data",
                description: "No real-time way to test different strategies",
              },
              {
                icon: Zap,
                title: "No clear way to compare strategies",
                description: "Hard to justify budget allocation decisions to stakeholders",
              },
            ].map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-6 bg-slate-50 border border-slate-200 h-full hover:shadow-soft-md transition-all">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                    <problem.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-lg font-manrope font-semibold text-slate-900 mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-inter leading-relaxed">
                    {problem.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-indigo-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-slate-900 mb-4">
              The complete campaign decision platform
            </h2>
            <p className="text-lg text-slate-600 font-inter max-w-2xl mx-auto">
              Simulate, analyze, and optimize campaigns before spending a single rupee
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: "ROI Simulation",
                description: "Calculate exact clicks, conversions, revenue, and ROI based on your inputs",
                features: ["Real-time calculations", "Multi-channel support", "Cost modeling"],
                color: "indigo",
              },
              {
                icon: GitCompare,
                title: "Scenario Comparison",
                description: "Save and compare multiple campaign strategies side-by-side",
                features: ["Unlimited scenarios", "Visual comparisons", "Best option highlighting"],
                color: "purple",
              },
              {
                icon: Eye,
                title: "Insight Engine",
                description: "Get intelligent recommendations based on your campaign parameters",
                features: ["Smart insights", "Performance warnings", "Revenue opportunities"],
                color: "blue",
              },
            ].map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-8 bg-white border border-slate-200 shadow-soft h-full hover:shadow-soft-md transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-14 h-14 bg-${solution.color}-50 rounded-xl flex items-center justify-center mb-6`}>
                    <solution.icon className={`w-7 h-7 text-${solution.color}-600`} />
                  </div>
                  <h3 className="text-xl font-manrope font-semibold text-slate-900 mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-inter leading-relaxed mb-6">
                    {solution.description}
                  </p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="font-inter">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-indigo-700 rounded-2xl p-12 text-center shadow-xl"
          >
            <Users className="w-16 h-16 text-white/90 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-white mb-4">
              Trusted by 100+ growth teams
            </h2>
            <p className="text-lg text-indigo-100 font-inter mb-8 max-w-2xl mx-auto">
              Marketing teams, KAMs, and growth leaders use RevLift to make confident, data-backed campaign decisions
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-white">
              <div>
                <div className="text-4xl font-manrope font-bold mb-1">₹50Cr+</div>
                <div className="text-sm text-indigo-200 font-inter">Simulated revenue impact</div>
              </div>
              <div className="hidden sm:block w-px h-16 bg-indigo-400/50"></div>
              <div>
                <div className="text-4xl font-manrope font-bold mb-1">1,000+</div>
                <div className="text-sm text-indigo-200 font-inter">Scenarios created</div>
              </div>
              <div className="hidden sm:block w-px h-16 bg-indigo-400/50"></div>
              <div>
                <div className="text-4xl font-manrope font-bold mb-1">95%</div>
                <div className="text-sm text-indigo-200 font-inter">Decision confidence</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-indigo-50/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-manrope font-bold text-slate-900 mb-6">
              Start optimizing your campaigns today
            </h2>
            <p className="text-lg text-slate-600 font-inter mb-10 max-w-2xl mx-auto">
              No credit card required. Run unlimited simulations. Make better decisions.
            </p>
            <Link to="/simulator">
              <Button
                size="lg"
                className="bg-primary hover:bg-indigo-700 text-base px-10 py-6 shadow-lg hover:shadow-xl transition-all"
                data-testid="final-cta"
              >
                Run Your First Simulation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
