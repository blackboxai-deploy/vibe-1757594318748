'use client';

import { DashboardSettings } from '@/types/metrics';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';

interface CustomizationPanelProps {
  settings: DashboardSettings;
  onSettingsChange: (settings: DashboardSettings) => void;
}

export default function CustomizationPanel({ settings, onSettingsChange }: CustomizationPanelProps) {
  const { theme, setTheme } = useTheme();

  const handleSettingChange = (key: keyof DashboardSettings, value: any) => {
    const newSettings = {
      ...settings,
      [key]: value
    };
    onSettingsChange(newSettings);
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    handleSettingChange('theme', newTheme);
  };

  const handleRefreshIntervalChange = (value: number[]) => {
    handleSettingChange('refreshInterval', value[0]);
  };

  const resetToDefaults = () => {
    const defaultSettings: DashboardSettings = {
      theme: 'light',
      layout: 'comfortable',
      visibleMetrics: [],
      widgetOrder: [],
      chartColors: {
        primary: '#3b82f6',
        secondary: '#64748b',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444'
      },
      refreshInterval: 30,
      showTrends: true,
      showTargets: true
    };
    
    onSettingsChange(defaultSettings);
    setTheme('light');
  };

  return (
    <div className="space-y-6">
      {/* Theme Settings */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Theme</Label>
        <Select value={theme} onValueChange={handleThemeChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Layout Settings */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Layout Density</Label>
        <Select 
          value={settings.layout} 
          onValueChange={(value) => handleSettingChange('layout', value)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="compact">Compact</SelectItem>
            <SelectItem value="comfortable">Comfortable</SelectItem>
            <SelectItem value="spacious">Spacious</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Display Options */}
      <div className="space-y-4">
        <Label className="text-sm font-medium">Display Options</Label>
        
        <div className="flex items-center justify-between">
          <Label htmlFor="show-trends" className="text-sm font-normal">
            Show Trend Indicators
          </Label>
          <Switch
            id="show-trends"
            checked={settings.showTrends}
            onCheckedChange={(checked) => handleSettingChange('showTrends', checked)}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="show-targets" className="text-sm font-normal">
            Show Target Lines
          </Label>
          <Switch
            id="show-targets"
            checked={settings.showTargets}
            onCheckedChange={(checked) => handleSettingChange('showTargets', checked)}
          />
        </div>
      </div>

      <Separator />

      {/* Refresh Settings */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">
          Auto Refresh Interval: {settings.refreshInterval}s
        </Label>
        <Slider
          value={[settings.refreshInterval]}
          onValueChange={handleRefreshIntervalChange}
          max={300}
          min={5}
          step={5}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>5s</span>
          <span>5min</span>
        </div>
      </div>

      <Separator />

      {/* Chart Colors */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Chart Color Scheme</Label>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="primary-color" className="text-xs text-muted-foreground">Primary</Label>
            <div className="flex items-center space-x-2">
              <div 
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: settings.chartColors.primary }}
              />
              <input
                id="primary-color"
                type="color"
                value={settings.chartColors.primary}
                onChange={(e) => handleSettingChange('chartColors', {
                  ...settings.chartColors,
                  primary: e.target.value
                })}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="success-color" className="text-xs text-muted-foreground">Success</Label>
            <div className="flex items-center space-x-2">
              <div 
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: settings.chartColors.success }}
              />
              <input
                id="success-color"
                type="color"
                value={settings.chartColors.success}
                onChange={(e) => handleSettingChange('chartColors', {
                  ...settings.chartColors,
                  success: e.target.value
                })}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="warning-color" className="text-xs text-muted-foreground">Warning</Label>
            <div className="flex items-center space-x-2">
              <div 
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: settings.chartColors.warning }}
              />
              <input
                id="warning-color"
                type="color"
                value={settings.chartColors.warning}
                onChange={(e) => handleSettingChange('chartColors', {
                  ...settings.chartColors,
                  warning: e.target.value
                })}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="error-color" className="text-xs text-muted-foreground">Error</Label>
            <div className="flex items-center space-x-2">
              <div 
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: settings.chartColors.error }}
              />
              <input
                id="error-color"
                type="color"
                value={settings.chartColors.error}
                onChange={(e) => handleSettingChange('chartColors', {
                  ...settings.chartColors,
                  error: e.target.value
                })}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Reset Settings */}
      <div className="pt-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={resetToDefaults}
          className="w-full"
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
}