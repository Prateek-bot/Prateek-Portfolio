import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Trash2, Play } from "lucide-react";
import { motion } from "framer-motion";

const ScenarioManager = ({ scenarios, onLoadScenario, onDeleteScenario, selectedScenario }) => {
  if (scenarios.length === 0) {
    return (
      <Card className="p-6 bg-white shadow-soft border border-slate-100">
        <div className="text-center py-8">
          <p className="text-sm text-slate-500 font-inter">
            No saved scenarios yet. Configure a campaign and save it to compare later.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-white shadow-soft border border-slate-100">
      <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-4">
        Saved Scenarios
      </h3>
      <div className="space-y-2">
        {scenarios.map((scenario, index) => (
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`p-3 rounded-lg border transition-all ${
              selectedScenario?.id === scenario.id
                ? "border-primary bg-primary/5"
                : "border-slate-200 bg-slate-50 hover:bg-slate-100"
            }`}
            data-testid={`scenario-item-${scenario.id}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="text-sm font-inter font-semibold text-slate-800">
                  {scenario.name}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  {scenario.inputs.channel} • {scenario.inputs.audience_size.toLocaleString()} users
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onLoadScenario(scenario)}
                  data-testid={`load-scenario-${scenario.id}`}
                >
                  <Play className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onDeleteScenario(scenario.id)}
                  data-testid={`delete-scenario-${scenario.id}`}
                >
                  <Trash2 className="w-3 h-3 text-red-500" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default ScenarioManager;
