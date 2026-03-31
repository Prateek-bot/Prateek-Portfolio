import React, { useState } from "react";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Save, RefreshCw, Info, Play, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "./ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { motion } from "framer-motion";

const CampaignInputPanel = ({ 
  inputs, 
  onInputChange, 
  onSaveScenario, 
  onResetToDefaults,
  scenarios,
  selectedScenario,
  onLoadScenario,
  onDeleteScenario
}) => {
  const [scenarioName, setScenarioName] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSave = async () => {
    if (scenarioName.trim()) {
      await onSaveScenario(scenarioName);
      setScenarioName("");
      setDialogOpen(false);
    }
  };

  return (
    <TooltipProvider>
      <div className="space-y-4">
        {/* Campaign Setup Section */}
        <Card className="p-6 bg-white shadow-soft border border-slate-100">
          <div className="mb-6">
            <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-1">
              Campaign Setup
            </h3>
            <p className="text-xs text-slate-500 font-inter">
              Define your campaign structure
            </p>
          </div>

          <div className="space-y-5">
            {/* Audience Size */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-inter font-semibold text-slate-700">
                    Audience Size
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-slate-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Total number of users who will receive your campaign message</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  type="number"
                  value={inputs.audience_size}
                  onChange={(e) => onInputChange("audience_size", parseInt(e.target.value) || 0)}
                  className="w-28 h-8 text-right font-mono text-sm"
                  data-testid="audience-size-input"
                />
              </div>
              <Slider
                value={[inputs.audience_size]}
                onValueChange={(val) => onInputChange("audience_size", val[0])}
                min={1000}
                max={500000}
                step={1000}
                className="w-full"
                data-testid="audience-size-slider"
              />
              <p className="text-xs text-slate-400">{inputs.audience_size.toLocaleString()} users</p>
            </div>

            {/* Channel */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-sm font-inter font-semibold text-slate-700">
                  Channel
                </Label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-4 h-4 text-slate-400 cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Communication channel for your campaign. Different channels have different costs.</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Select value={inputs.channel} onValueChange={(val) => onInputChange("channel", val)}>
                <SelectTrigger className="w-full" data-testid="channel-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Push" data-testid="channel-push">Push Notification (₹0.02/msg)</SelectItem>
                  <SelectItem value="Email" data-testid="channel-email">Email (₹0.10/msg)</SelectItem>
                  <SelectItem value="SMS" data-testid="channel-sms">SMS (₹0.25/msg)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Frequency */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-inter font-semibold text-slate-700">
                    Frequency (per week)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-slate-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Number of times per week this campaign will be sent</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  type="number"
                  value={inputs.frequency}
                  onChange={(e) => onInputChange("frequency", parseInt(e.target.value) || 1)}
                  className="w-20 h-8 text-right font-mono text-sm"
                  data-testid="frequency-input"
                />
              </div>
              <Slider
                value={[inputs.frequency]}
                onValueChange={(val) => onInputChange("frequency", val[0])}
                min={1}
                max={10}
                step={1}
                className="w-full"
                data-testid="frequency-slider"
              />
              {inputs.frequency > 5 && (
                <p className="text-xs text-amber-600">⚠️ High frequency may cause user fatigue</p>
              )}
            </div>
          </div>
        </Card>

        {/* Performance Inputs Section */}
        <Card className="p-6 bg-white shadow-soft border border-slate-100">
          <div className="mb-6">
            <h3 className="text-lg font-manrope font-semibold text-slate-800 mb-1">
              Performance Inputs
            </h3>
            <p className="text-xs text-slate-500 font-inter">
              Expected campaign performance metrics
            </p>
          </div>

          <div className="space-y-5">
            {/* CTR */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-inter font-semibold text-slate-700">
                    CTR (%)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-slate-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Click-through rate: % of users who click your message</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  type="number"
                  value={inputs.ctr}
                  onChange={(e) => onInputChange("ctr", parseFloat(e.target.value) || 0)}
                  className="w-20 h-8 text-right font-mono text-sm"
                  step="0.1"
                  data-testid="ctr-input"
                />
              </div>
              <Slider
                value={[inputs.ctr]}
                onValueChange={(val) => onInputChange("ctr", val[0])}
                min={0.1}
                max={10}
                step={0.1}
                className="w-full"
                data-testid="ctr-slider"
              />
              <p className="text-xs text-slate-400">Typical range: 2–5%</p>
            </div>

            {/* Conversion Rate */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-inter font-semibold text-slate-700">
                    Conversion Rate (%)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-slate-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">% of clicks that result in a purchase or desired action</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  type="number"
                  value={inputs.conversion_rate}
                  onChange={(e) => onInputChange("conversion_rate", parseFloat(e.target.value) || 0)}
                  className="w-20 h-8 text-right font-mono text-sm"
                  step="0.1"
                  data-testid="conversion-rate-input"
                />
              </div>
              <Slider
                value={[inputs.conversion_rate]}
                onValueChange={(val) => onInputChange("conversion_rate", val[0])}
                min={0.1}
                max={10}
                step={0.1}
                className="w-full"
                data-testid="conversion-rate-slider"
              />
              <p className="text-xs text-slate-400">Typical range: 1–3%</p>
            </div>

            {/* AOV */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-inter font-semibold text-slate-700">
                    Avg Order Value (₹)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-4 h-4 text-slate-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Average revenue per conversion/purchase</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  type="number"
                  value={inputs.aov}
                  onChange={(e) => onInputChange("aov", parseFloat(e.target.value) || 0)}
                  className="w-28 h-8 text-right font-mono text-sm"
                  data-testid="aov-input"
                />
              </div>
              <Slider
                value={[inputs.aov]}
                onValueChange={(val) => onInputChange("aov", val[0])}
                min={100}
                max={10000}
                step={100}
                className="w-full"
                data-testid="aov-slider"
              />
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-2">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full" data-testid="save-scenario-button">
                <Save className="w-4 h-4 mr-2" />
                Save Scenario
              </Button>
            </DialogTrigger>
            <DialogContent data-testid="save-scenario-dialog">
              <DialogHeader>
                <DialogTitle>Save Scenario</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="scenario-name">Scenario Name</Label>
                  <Input
                    id="scenario-name"
                    placeholder="e.g., High Frequency Campaign"
                    value={scenarioName}
                    onChange={(e) => setScenarioName(e.target.value)}
                    data-testid="scenario-name-input"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSave} data-testid="confirm-save-button">
                  Save
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button 
            variant="outline" 
            className="w-full" 
            onClick={onResetToDefaults}
            data-testid="reset-button"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>

        {/* Saved Scenarios */}
        {scenarios.length > 0 && (
          <Card className="p-4 bg-white shadow-soft border border-slate-100">
            <h4 className="text-sm font-manrope font-semibold text-slate-800 mb-3">
              Saved Scenarios
            </h4>
            <div className="space-y-2">
              {scenarios.map((scenario) => (
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-2 rounded-lg border transition-all ${
                    selectedScenario?.id === scenario.id
                      ? "border-primary bg-primary/5"
                      : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-inter font-semibold text-slate-800 truncate">
                        {scenario.name}
                      </h5>
                      <p className="text-xs text-slate-500">
                        {scenario.inputs.channel} • {scenario.inputs.audience_size.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 w-7 p-0"
                        onClick={() => onLoadScenario(scenario)}
                      >
                        <Play className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 w-7 p-0 hover:text-red-600"
                        onClick={() => onDeleteScenario(scenario.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </TooltipProvider>
  );
};

export default CampaignInputPanel;
