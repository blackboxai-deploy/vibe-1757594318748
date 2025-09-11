'use client';

import { useState } from 'react';
import { QualityMetric, DashboardSettings } from '@/types/metrics';
import MetricCard from '@/components/MetricCard';
import TrendChart from '@/components/TrendChart';
import ComparisonChart from '@/components/ComparisonChart';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, TrendingUp, Grid3X3 } from 'lucide-react';

interface MetricGridProps {
  metrics: QualityMetric[];
  settings: DashboardSettings;
  layout?: 'compact' | 'comfortable' | 'spacious';
}

export default function MetricGrid({ metrics, settings, layout = 'comfortable' }: MetricGridProps) {
  const [selectedMetric, setSelectedMetric] = useState<QualityMetric | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'comparison' | 'trends'>('grid');

  const handleMetricClick = (metric: QualityMetric) => {
    setSelectedMetric(metric);
  };

  const getGridColumns = () => {
    switch (layout) {
      case 'compact':
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5';
      case 'comfortable':
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
      case 'spacious':
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
      default:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
    }
  };

  const getCardSize = () => {
    switch (layout) {
      case 'compact':
        return 'small';
      case 'comfortable':
        return 'medium';
      case 'spacious':
        return 'large';
      default:
        return 'medium';
    }
  };

  if (metrics.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center space-y-4">
          <div className="text-4xl text-muted-foreground">📊</div>
          <h3 className="text-lg font-semibold">No metrics to display</h3>
          <p className="text-muted-foreground">
            Adjust your filters to see quality metrics data
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4 mr-2" />
            Grid View
          </Button>
          <Button
            variant={viewMode === 'comparison' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('comparison')}
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Compare
          </Button>
          <Button
            variant={viewMode === 'trends' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('trends')}
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Trends
          </Button>
        </div>
        
        <Badge variant="outline">
          {metrics.length} metrics
        </Badge>
      </div>

      {/* Content based on view mode */}
      {viewMode === 'grid' && (
        <div className={`grid gap-6 ${getGridColumns()}`}>
          {metrics.map((metric) => (
            <MetricCard
              key={metric.id}
              metric={metric}
              size={getCardSize() as any}
              showChart={settings.showTrends}
              showTrend={settings.showTrends}
              onClick={() => handleMetricClick(metric)}
            />
          ))}
        </div>
      )}

      {viewMode === 'comparison' && (
        <div className="space-y-6">
          <ComparisonChart
            metrics={metrics}
            title="Metrics Comparison"
            height={500}
          />
        </div>
      )}

      {viewMode === 'trends' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {metrics.slice(0, 6).map((metric) => (
            <Card key={metric.id}>
              <CardContent className="p-6">
                <TrendChart
                  data={metric.historical}
                  title={metric.name}
                  color={metric.trend === 'up' ? '#10b981' : metric.trend === 'down' ? '#ef4444' : '#6b7280'}
                  unit={metric.unit}
                  target={metric.target}
                  height={250}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Metric Detail Modal */}
      {selectedMetric && (
        <Dialog open={!!selectedMetric} onOpenChange={() => setSelectedMetric(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-3">
                <span>{selectedMetric.name}</span>
                {selectedMetric.severity && (
                  <Badge variant="outline">
                    {selectedMetric.severity}
                  </Badge>
                )}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Current Value</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">
                      {selectedMetric.value.toFixed(1)}{selectedMetric.unit}
                    </div>
                    {selectedMetric.target && (
                      <div className="text-sm text-muted-foreground mt-2">
                        Target: {selectedMetric.target.toFixed(1)}{selectedMetric.unit}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {selectedMetric.trend === 'up' ? '↗️' : selectedMetric.trend === 'down' ? '↘️' : '➡️'}
                      {selectedMetric.trendPercentage.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">
                      Last 7 days
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge className="capitalize">
                      {selectedMetric.category.replace('-', ' ')}
                    </Badge>
                    <div className="text-sm text-muted-foreground mt-2">
                      {selectedMetric.description}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="trend" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="trend">Trend Analysis</TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                </TabsList>
                
                <TabsContent value="trend" className="space-y-4">
                  <TrendChart
                    data={selectedMetric.historical}
                    title={`${selectedMetric.name} - Historical Trend`}
                    color="#3b82f6"
                    unit={selectedMetric.unit}
                    target={selectedMetric.target}
                    height={350}
                  />
                </TabsContent>
                
                <TabsContent value="details" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">ID:</span>
                      <span className="ml-2 font-mono">{selectedMetric.id}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Updated:</span>
                      <span className="ml-2">{new Date(selectedMetric.lastUpdated).toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Unit:</span>
                      <span className="ml-2">{selectedMetric.unit}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Data Points:</span>
                      <span className="ml-2">{selectedMetric.historical.length}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium">Description</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedMetric.description}
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}