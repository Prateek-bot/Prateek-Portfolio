import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Target, DollarSign, Users, AlertCircle, Lightbulb, ArrowRight, Info } from "lucide-react";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import CampaignInputPanel from "../components/CampaignInputPanel";
import LiveImpactPanel from "../components/LiveImpactPanel";
import DecisionPanel from "../components/DecisionPanel";
import { calculateCampaignMetrics, generateInsights, getQuickRecommendation } from "../utils/calculationEngine";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../components/ui/tooltip";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Demo data
const DEMO_INPUTS = {
  audience_size: 50000,
  channel: "Push",
  frequency: 2,
  ctr: 3.5,
  conversion_rate: 1.2,
  aov: 1500,
};

const Dashboard = () => {
  const [clientMode, setClientMode] = useState(false);
  const [currentInputs, setCurrentInputs] = useState(DEMO_INPUTS);
  const [previousMetrics, setPreviousMetrics] = useState(null);
  const [changedField, setChangedField] = useState(null);
  const [scenarios, setScenarios] = useState([]);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [showAssumptions, setShowAssumptions] = useState(false);

  // Calculate metrics using centralized engine
  const metrics = calculateCampaignMetrics(currentInputs);
  const insights = generateInsights(currentInputs, metrics);
  const quickRecommendation = getQuickRecommendation(metrics, currentInputs);

  useEffect(() => {
    loadScenarios();
  }, []);

  const loadScenarios = async () => {
    try {
      const response = await axios.get(`${API}/scenarios`);
      setScenarios(response.data);
    } catch (error) {
      console.error("Error loading scenarios:", error);
    }
  };

  const handleInputChange = (field, value) => {
    // Track previous metrics for delta calculation
    setPreviousMetrics(metrics);
    setChangedField(field);
    
    setCurrentInputs({ ...currentInputs, [field]: value });
    
    // Clear changed field after animation
    setTimeout(() => setChangedField(null), 1000);
  };

  const handleSaveScenario = async (name) => {
    try {
      const scenarioData = {
        name,
        inputs: currentInputs,
        outputs: {
          clicks: metrics.total_clicks,
          conversions: metrics.total_conversions,
          revenue: metrics.total_revenue,
          cost: metrics.total_cost,
          roi: metrics.roi,
        },
        insights: insights.map(i => ({ type: i.type, message: i.message, priority: i.priority })),
      };
      const response = await axios.post(`${API}/scenarios`, scenarioData);
      await loadScenarios();
      setSelectedScenario(response.data);
      return response.data;
    } catch (error) {
      console.error("Error saving scenario:", error);
      throw error;
    }
  };

  const handleLoadScenario = (scenario) => {
    setPreviousMetrics(metrics);
    setCurrentInputs(scenario.inputs);
    setSelectedScenario(scenario);
  };

  const handleDeleteScenario = async (scenarioId) => {
    try {
      await axios.delete(`${API}/scenarios/${scenarioId}`);
      await loadScenarios();
      if (selectedScenario?.id === scenarioId) {
        setSelectedScenario(null);
      }
    } catch (error) {
      console.error("Error deleting scenario:", error);
    }
  };

  const handleResetToDefaults = () => {
    setPreviousMetrics(metrics);
    setCurrentInputs(DEMO_INPUTS);
  };

  // Calculate deltas
  const deltas = previousMetrics ? {
    revenue: metrics.total_revenue - previousMetrics.total_revenue,
    roi: metrics.roi - previousMetrics.roi,
    conversions: metrics.total_conversions - previousMetrics.total_conversions,
  } : null;

  return (
    <div className=\"min-h-screen bg-background\">
      {/* Header */}
      <header className=\"bg-white border-b border-slate-200 sticky top-0 z-50 shadow-soft\">
        <div className=\"max-w-[1800px] mx-auto px-6 py-4\">
          <div className=\"flex items-center justify-between\">
            <div className=\"flex items-center gap-3\">
              <div className=\"w-10 h-10 bg-primary rounded-lg flex items-center justify-center\">
                <BarChart3 className=\"w-6 h-6 text-white\" />
              </div>
              <div>
                <h1 className=\"text-2xl font-manrope font-bold text-slate-900\">
                  RevLift Simulator
                </h1>
                <p className=\"text-xs text-slate-500 font-inter\">
                  Campaign ROI Decision Workspace
                </p>
              </div>
            </div>
            <div className=\"flex items-center gap-4\">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => setShowAssumptions(!showAssumptions)}
                      className=\"flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors\"
                    >
                      <Info className=\"w-4 h-4\" />
                      <span className=\"hidden sm:inline\">Assumptions</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>View calculation assumptions and disclaimers</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <div className=\"flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200\">
                <Label htmlFor=\"client-mode\" className=\"text-sm font-inter font-medium text-slate-700\">
                  Client Mode
                </Label>
                <Switch
                  id=\"client-mode\"
                  checked={clientMode}
                  onCheckedChange={setClientMode}
                  data-testid=\"client-mode-toggle\"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Assumption Banner */}
      {showAssumptions && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className=\"bg-amber-50 border-b border-amber-200\"
        >
          <div className=\"max-w-[1800px] mx-auto px-6 py-4\">
            <div className=\"flex items-start gap-3\">
              <AlertCircle className=\"w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5\" />
              <div className=\"flex-1\">
                <h3 className=\"text-sm font-semibold text-amber-900 mb-1\">
                  About these projections
                </h3>
                <p className=\"text-sm text-amber-800 leading-relaxed\">
                  Results are based on assumed CTR, conversion rates, and campaign frequency. 
                  Actual performance may vary depending on execution, targeting, creative quality, and external factors. 
                  Use these estimates as guidelines for strategic planning, not guaranteed outcomes.
                </p>
              </div>
              <button
                onClick={() => setShowAssumptions(false)}
                className=\"text-amber-600 hover:text-amber-900 text-sm font-medium\"
              >
                Dismiss
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content - 3 Zone Layout */}
      <div className=\"max-w-[1800px] mx-auto px-6 py-8\">
        {!clientMode ? (
          <div className=\"grid grid-cols-1 lg:grid-cols-12 gap-6\">
            {/* Zone 1: Input Panel (LEFT) */}
            <div className=\"lg:col-span-3\">
              <CampaignInputPanel
                inputs={currentInputs}
                onInputChange={handleInputChange}
                onSaveScenario={handleSaveScenario}
                onResetToDefaults={handleResetToDefaults}
                scenarios={scenarios}
                selectedScenario={selectedScenario}
                onLoadScenario={handleLoadScenario}
                onDeleteScenario={handleDeleteScenario}
              />
            </div>

            {/* Zone 2: Live Impact Panel (CENTER) - Most Important */}
            <div className=\"lg:col-span-5\">
              <LiveImpactPanel
                metrics={metrics}
                inputs={currentInputs}
                deltas={deltas}
                changedField={changedField}
              />
            </div>

            {/* Zone 3: Decision Panel (RIGHT) */}
            <div className=\"lg:col-span-4\">
              <DecisionPanel
                metrics={metrics}
                insights={insights}
                quickRecommendation={quickRecommendation}
                inputs={currentInputs}
              />
            </div>
          </div>
        ) : (
          // Client Mode - Simplified View
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LiveImpactPanel
              metrics={metrics}
              inputs={currentInputs}
              deltas={deltas}
              changedField={changedField}
              clientMode={true}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
