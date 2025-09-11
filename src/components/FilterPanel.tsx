'use client';

import { useState } from 'react';
import { FilterOptions } from '@/types/metrics';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

import { Separator } from '@/components/ui/separator';
import { mockProjects } from '@/lib/mockData';

interface FilterPanelProps {
  filters: FilterOptions;
  onFiltersChange: (filters: Partial<FilterOptions>) => void;
}

export default function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleQuickFilter = (quickFilter: string) => {
    const now = new Date();
    let start = new Date();
    
    switch (quickFilter) {
      case 'last7days':
        start.setDate(now.getDate() - 7);
        break;
      case 'lastMonth':
        start.setMonth(now.getMonth() - 1);
        break;
      case 'lastQuarter':
        start.setMonth(now.getMonth() - 3);
        break;
    }
    
    const newFilters = {
      ...localFilters,
      dateRange: {
        start: start.toISOString().split('T')[0],
        end: now.toISOString().split('T')[0]
      },
      quickFilter: quickFilter as any
    };
    
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleDateRangeChange = (field: 'start' | 'end', value: string) => {
    const newFilters = {
      ...localFilters,
      dateRange: {
        ...localFilters.dateRange,
        [field]: value
      },
      quickFilter: undefined
    };
    
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleCategoryToggle = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...localFilters.categories, category as any]
      : localFilters.categories.filter(c => c !== category);
    
    const newFilters = {
      ...localFilters,
      categories: newCategories
    };
    
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSeverityToggle = (severity: string, checked: boolean) => {
    const newSeverities = checked
      ? [...localFilters.severities, severity as any]
      : localFilters.severities.filter(s => s !== severity);
    
    const newFilters = {
      ...localFilters,
      severities: newSeverities
    };
    
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleProjectToggle = (projectId: string, checked: boolean) => {
    const newProjects = checked
      ? [...localFilters.projects, projectId]
      : localFilters.projects.filter(p => p !== projectId);
    
    const newFilters = {
      ...localFilters,
      projects: newProjects
    };
    
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters: FilterOptions = {
      dateRange: {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0]
      },
      projects: [],
      categories: [],
      severities: [],
      quickFilter: undefined
    };
    
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const categories = [
    { id: 'code-quality', label: 'Code Quality' },
    { id: 'testing', label: 'Testing' },
    { id: 'performance', label: 'Performance' },
    { id: 'security', label: 'Security' },
    { id: 'maintainability', label: 'Maintainability' },
    { id: 'reliability', label: 'Reliability' }
  ];

  const severities = [
    { id: 'low', label: 'Low' },
    { id: 'medium', label: 'Medium' },
    { id: 'high', label: 'High' },
    { id: 'critical', label: 'Critical' }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Filters */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Quick Filters</Label>
        <div className="grid grid-cols-1 gap-2">
          <Button
            variant={localFilters.quickFilter === 'last7days' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('last7days')}
            className="justify-start"
          >
            Last 7 Days
          </Button>
          <Button
            variant={localFilters.quickFilter === 'lastMonth' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('lastMonth')}
            className="justify-start"
          >
            Last Month
          </Button>
          <Button
            variant={localFilters.quickFilter === 'lastQuarter' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleQuickFilter('lastQuarter')}
            className="justify-start"
          >
            Last Quarter
          </Button>
        </div>
      </div>

      <Separator />

      {/* Custom Date Range */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Custom Date Range</Label>
        <div className="grid grid-cols-1 gap-3">
          <div>
            <Label htmlFor="start-date" className="text-xs text-muted-foreground">Start Date</Label>
            <Input
              id="start-date"
              type="date"
              value={localFilters.dateRange.start}
              onChange={(e) => handleDateRangeChange('start', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="end-date" className="text-xs text-muted-foreground">End Date</Label>
            <Input
              id="end-date"
              type="date"
              value={localFilters.dateRange.end}
              onChange={(e) => handleDateRangeChange('end', e.target.value)}
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Projects */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Projects</Label>
        <div className="space-y-2">
          {mockProjects.map((project) => (
            <div key={project.id} className="flex items-center space-x-2">
              <Checkbox
                id={`project-${project.id}`}
                checked={localFilters.projects.includes(project.id)}
                onCheckedChange={(checked) => handleProjectToggle(project.id, checked as boolean)}
              />
              <Label 
                htmlFor={`project-${project.id}`} 
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {project.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Categories */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Categories</Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category.id}`}
                checked={localFilters.categories.includes(category.id as any)}
                onCheckedChange={(checked) => handleCategoryToggle(category.id, checked as boolean)}
              />
              <Label 
                htmlFor={`category-${category.id}`} 
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {category.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Severities */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Severities</Label>
        <div className="space-y-2">
          {severities.map((severity) => (
            <div key={severity.id} className="flex items-center space-x-2">
              <Checkbox
                id={`severity-${severity.id}`}
                checked={localFilters.severities.includes(severity.id as any)}
                onCheckedChange={(checked) => handleSeverityToggle(severity.id, checked as boolean)}
              />
              <Label 
                htmlFor={`severity-${severity.id}`} 
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {severity.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Clear Filters */}
      <div className="pt-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={clearAllFilters}
          className="w-full"
        >
          Clear All Filters
        </Button>
      </div>
    </div>
  );
}