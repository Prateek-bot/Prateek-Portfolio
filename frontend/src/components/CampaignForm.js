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
import { Save, Info } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "./ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

const CampaignForm = ({ inputs, onInputChange, onSaveScenario, currentScenario }) => {
  const [scenarioName, setScenarioName] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleChange = (field, value) => {
    onInputChange({ ...inputs, [field]: value });
  };

  const handleSave = async () => {
    if (scenarioName.trim()) {
      await onSaveScenario(scenarioName);
      setScenarioName("");
      setDialogOpen(false);
    }
  };

  return (
    <Card className="p-6 bg-white shadow-soft border border-slate-100">
      <TooltipProvider>
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-manrope font-semibold text-slate-800 mb-1">
              Campaign Inputs
            </h2>
            <p className="text-sm text-slate-500 font-inter">
              Configure your campaign parameters
            </p>
          </div>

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
                onChange={(e) => handleChange("audience_size", parseInt(e.target.value) || 0)}
                className="w-28 h-8 text-right font-mono text-sm"
                data-testid="audience-size-input"
              />
            </div>
            <Slider
              value={[inputs.audience_size]}
              onValueChange={(val) => handleChange("audience_size", val[0])}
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
                  <p className="max-w-xs">Communication channel for your campaign. Different channels have different costs per message.</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Select value={inputs.channel} onValueChange={(val) => handleChange("channel", val)}>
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
                    <p className="max-w-xs">How many times per week this campaign will be sent to your audience</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Input
                type="number"
                value={inputs.frequency}
                onChange={(e) => handleChange("frequency", parseInt(e.target.value) || 1)}
                className="w-20 h-8 text-right font-mono text-sm"
                data-testid="frequency-input"
              />
            </div>
            <Slider
              value={[inputs.frequency]}
              onValueChange={(val) => handleChange("frequency", val[0])}
              min={1}
              max={10}
              step={1}
              className="w-full"
              data-testid="frequency-slider"
            />
          </div>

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
                    <p className="max-w-xs">Click-through rate: Percentage of users who click your message</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Input
                type="number"
                value={inputs.ctr}
                onChange={(e) => handleChange("ctr", parseFloat(e.target.value) || 0)}
                className="w-20 h-8 text-right font-mono text-sm"
                step="0.1"
                data-testid="ctr-input"
              />
            </div>
            <Slider
              value={[inputs.ctr]}
              onValueChange={(val) => handleChange("ctr", val[0])}
              min={0.1}
              max={10}
              step={0.1}
              className="w-full"
              data-testid="ctr-slider"
            />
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
                    <p className="max-w-xs">Percentage of users who click AND complete a purchase or desired action</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Input
                type="number"
                value={inputs.conversion_rate}
                onChange={(e) => handleChange("conversion_rate", parseFloat(e.target.value) || 0)}
                className="w-20 h-8 text-right font-mono text-sm"
                step="0.1"
                data-testid="conversion-rate-input"
              />
            </div>
            <Slider
              value={[inputs.conversion_rate]}
              onValueChange={(val) => handleChange("conversion_rate", val[0])}
              min={0.1}
              max={10}
              step={0.1}
              className="w-full"
              data-testid="conversion-rate-slider"
            />
          </div>

          {/* AOV */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Label className="text-sm font-inter font-semibold text-slate-700">
                  Average Order Value (₹)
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
                onChange={(e) => handleChange("aov", parseFloat(e.target.value) || 0)}
                className="w-28 h-8 text-right font-mono text-sm"
                data-testid="aov-input"
              />
            </div>
            <Slider
              value={[inputs.aov]}
              onValueChange={(val) => handleChange("aov", val[0])}
              min={100}
              max={10000}
              step={100}
              className="w-full"
              data-testid="aov-slider"
            />
          </div>

          {/* Save Scenario Button */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full" variant="outline" data-testid="save-scenario-button">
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
        </div>
      </TooltipProvider>
    </Card>
  );
};

export default CampaignForm;
