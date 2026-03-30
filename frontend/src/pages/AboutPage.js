import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Target, Users, Zap, Heart } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16 px-6 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        <div className="max-w-4xl mx-auto text-center">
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
            <p className="text-lg sm:text-xl text-slate-600 font-inter leading-relaxed">
              RevLift exists to help marketing teams make confident, data-backed decisions before campaigns go live
            </p>
          </motion.div>
        </div>
      </section>

      {/* What RevLift Does */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-slate-900 mb-6">
              What RevLift does
            </h2>
            <div className="space-y-4 text-lg text-slate-700 font-inter leading-relaxed">
              <p>
                RevLift is a campaign ROI simulator that helps marketing teams predict, compare, and optimize campaign performance <strong>before</strong> spending budget.
              </p>
              <p>
                Instead of relying on guesswork or outdated benchmarks, teams can simulate real scenarios, adjust parameters like audience size, CTR, and conversion rates, and see instant ROI calculations.
              </p>
              <p>
                With intelligent insights and scenario comparison, RevLift turns raw numbers into actionable strategies—helping you choose the right channel, optimize frequency, and maximize returns.
              </p>
            </div>
          </motion.div>

          {/* Who It's For */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-slate-900 mb-8">
              Who it's for
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Users,
                  title: "Growth Teams",
                  description: "Plan campaigns with confidence and justify budget allocation with data",
                },
                {
                  icon: Target,
                  title: "KAMs & Marketers",
                  description: "Present campaign strategies to clients with clear ROI projections",
                },
                {
                  icon: Zap,
                  title: "Performance Marketers",
                  description: "Optimize channel mix and frequency before executing campaigns",
                },
              ].map((audience, index) => (
                <Card key={index} className="p-6 bg-white border border-slate-200 shadow-soft hover:shadow-soft-md transition-all">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <audience.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-manrope font-semibold text-slate-900 mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-inter leading-relaxed">
                    {audience.description}
                  </p>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-10 bg-gradient-to-br from-primary/5 to-indigo-50 border border-primary/20">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-manrope font-bold text-slate-900 mb-4">
                    Our Philosophy
                  </h2>
                  <div className="space-y-4 text-base text-slate-700 font-inter leading-relaxed">
                    <p>
                      <strong>"Built for decision-making, not just reporting."</strong>
                    </p>
                    <p>
                      Most tools show you what happened. RevLift shows you what <em>could</em> happen—before you invest time, money, and resources.
                    </p>
                    <p>
                      We believe marketing decisions should be backed by simulation, not speculation. That's why we built a platform that's fast, intuitive, and designed for real-world campaign planning.
                    </p>
                    <p>
                      No bloat. No unnecessary complexity. Just clean, powerful tools that help you make better decisions, faster.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-manrope font-bold text-slate-900 mb-6">
            Ready to make better campaign decisions?
          </h2>
          <p className="text-lg text-slate-600 font-inter mb-8">
            Start simulating, comparing, and optimizing your campaigns today
          </p>
          <Link to="/simulator">
            <Button size="lg" className="bg-primary hover:bg-indigo-700">
              Run Your First Simulation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
