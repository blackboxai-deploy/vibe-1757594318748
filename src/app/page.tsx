'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import FilterPanel from '@/components/FilterPanel';
import CustomizationPanel from '@/components/CustomizationPanel';
import { FilterOptions } from '@/types/metrics';
import { useDashboardSettings, useFilterSettings } from '@/hooks/useLocalStorage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  const [settings, setSettings] = useDashboardSettings();
  const [filters, setFilters] = useFilterSettings();
  const [showFilters, setShowFilters] = useState(false);
  const [showCustomization, setShowCustomization] = useState(false);

  const handleFilterChange = (newFilters: Partial<FilterOptions>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold tracking-tight">Quality Metrics</h1>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="h-9"
            >
              Filters
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCustomization(!showCustomization)}
              className="h-9"
            >
              Customize
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Filter Sidebar */}
        {showFilters && (
          <div className="w-80 border-r border-border bg-background p-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <FilterPanel
                  filters={filters}
                  onFiltersChange={handleFilterChange}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-6">
            <Dashboard 
              filters={filters}
              settings={settings}
            />
          </div>
        </div>

        {/* Customization Sidebar */}
        {showCustomization && (
          <div className="w-80 border-l border-border bg-background p-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Customization</CardTitle>
              </CardHeader>
              <CardContent>
                <CustomizationPanel
                  settings={settings}
                  onSettingsChange={setSettings}
                />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}