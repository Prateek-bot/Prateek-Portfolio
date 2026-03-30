import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Users, Target, DollarSign, BarChart3, Zap } from "lucide-react";
import axios from "axios";
import CampaignForm from "../components/CampaignForm";
import ResultsPanel from "../components/ResultsPanel";
import ScenarioManager from "../components/ScenarioManager";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Demo data as specified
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
  const [results, setResults] = useState(null);
  const [insights, setInsights] = useState([]);
  const [scenarios, setScenarios] = useState([]);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [loading, setLoading] = useState(false);

  // Calculate on mount with demo data
  useEffect(() => {
    calculateMetrics(DEMO_INPUTS);
    loadScenarios();
  }, []);

  // Calculate metrics whenever inputs change
  useEffect(() => {
    calculateMetrics(currentInputs);
  }, [currentInputs]);

  const calculateMetrics = async (inputs) => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/calculate`, inputs);
      setResults(response.data.outputs);
      setInsights(response.data.insights);
    } catch (error) {
      console.error("Error calculating metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadScenarios = async () => {
    try {
      const response = await axios.get(`${API}/scenarios`);
      setScenarios(response.data);
    } catch (error) {
      console.error("Error loading scenarios:", error);
    }
  };

  const handleInputChange = (newInputs) => {
    setCurrentInputs(newInputs);
  };

  const handleSaveScenario = async (name) => {
    try {
      const scenarioData = {
        name,
        inputs: currentInputs,
        outputs: results,
        insights: insights,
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
    setCurrentInputs(scenario.inputs);
    setResults(scenario.outputs);
    setInsights(scenario.insights);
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-soft">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-manrope font-bold text-slate-900">
                  RevLift
                </h1>
                <p className="text-xs text-slate-500 font-inter">
                  Campaign ROI Simulator
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
                <Label htmlFor="client-mode" className="text-sm font-inter font-medium text-slate-700">
                  Client Mode
                </Label>
                <Switch
                  id="client-mode"
                  checked={clientMode}
                  onCheckedChange={setClientMode}
                  data-testid="client-mode-toggle"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {clientMode ? (
            <motion.div
              key="client-mode"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ResultsPanel
                results={results}
                insights={insights}
                inputs={currentInputs}
                loading={loading}
                clientMode={true}
                scenarios={scenarios}
              />
            </motion.div>
          ) : (
            <motion.div
              key="normal-mode"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left Panel - Campaign Form */}
              <div className="lg:col-span-4">
                <CampaignForm
                  inputs={currentInputs}
                  onInputChange={handleInputChange}
                  onSaveScenario={handleSaveScenario}
                  currentScenario={selectedScenario}
                  data-testid="campaign-form"
                />
                <div className="mt-6">
                  <ScenarioManager
                    scenarios={scenarios}
                    onLoadScenario={handleLoadScenario}
                    onDeleteScenario={handleDeleteScenario}
                    selectedScenario={selectedScenario}
                    data-testid="scenario-manager"
                  />
                </div>
              </div>

              {/* Right Panel - Results */}
              <div className="lg:col-span-8">
                <ResultsPanel
                  results={results}
                  insights={insights}
                  inputs={currentInputs}
                  loading={loading}
                  clientMode={false}
                  scenarios={scenarios}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;
