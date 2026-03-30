import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BarChart3, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const location = useLocation();
  const isSimulatorPage = location.pathname === "/simulator" || location.pathname === "/demo";

  // Don't show footer on simulator page
  if (isSimulatorPage) return null;

  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-manrope font-bold text-slate-900">
                  RevLift
                </h3>
                <p className="text-xs text-slate-500 font-inter">
                  Campaign ROI Simulator
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 font-inter leading-relaxed max-w-md">
              Predict and optimize campaign ROI before you spend a single rupee.
              Built for decision-making, not just reporting.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-manrope font-semibold text-slate-900 mb-4">
              Product
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/product"
                  className="text-sm text-slate-600 hover:text-primary transition-colors font-inter"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/simulator"
                  className="text-sm text-slate-600 hover:text-primary transition-colors font-inter"
                >
                  Simulator
                </Link>
              </li>
              <li>
                <Link
                  to="/demo"
                  className="text-sm text-slate-600 hover:text-primary transition-colors font-inter"
                >
                  Live Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-manrope font-semibold text-slate-900 mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-slate-600 hover:text-primary transition-colors font-inter"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 font-inter">
            © 2024 RevLift. Built for marketing teams who make data-driven decisions.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-primary hover:text-white transition-all flex items-center justify-center"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-primary hover:text-white transition-all flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-primary hover:text-white transition-all flex items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
