'use client';

import { useDashboardData } from '@/hooks/useDashboardData';
import { FilterOptions, DashboardSettings } from '@/types/metrics';
import MetricGrid from '@/components/MetricGrid';
import QualityGauge from '@/components/QualityGauge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface DashboardProps {
  filters: FilterOptions;
  settings: DashboardSettings;
}

export default function Dashboard({ filters, settings }: DashboardProps) {
  const { data, refreshData, isLoading } = useDashboardData(filters, settings.refreshInterval);

  const handleRefresh = () => {
    refreshData();
  };

  return (
    <div className="space-y-6">
      {/* Quality Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Quality Score */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              Overall Quality
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <QualityGauge score={data.qualityScore.overall} />
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last calculated</span>
                <span>{new Date(data.qualityScore.lastCalculated).toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quality Breakdown */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Quality Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Code Quality</div>
                <div className="text-2xl font-semibold">{data.qualityScore.codeQuality.toFixed(1)}</div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${data.qualityScore.codeQuality}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Testing</div>
                <div className="text-2xl font-semibold">{data.qualityScore.testing.toFixed(1)}</div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${data.qualityScore.testing}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Performance</div>
                <div className="text-2xl font-semibold">{data.qualityScore.performance.toFixed(1)}</div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-cyan-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${data.qualityScore.performance}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Security</div>
                <div className="text-2xl font-semibold">{data.qualityScore.security.toFixed(1)}</div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${data.qualityScore.security}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Maintainability</div>
                <div className="text-2xl font-semibold">{data.qualityScore.maintainability.toFixed(1)}</div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-orange-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${data.qualityScore.maintainability}%` }}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Reliability</div>
                <div className="text-2xl font-semibold">{data.qualityScore.reliability.toFixed(1)}</div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${data.qualityScore.reliability}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold">Metrics Overview</h2>
          <span className="text-sm text-muted-foreground">
            {data.metrics.length} metrics • Last updated: {new Date(data.lastRefresh).toLocaleTimeString()}
          </span>
        </div>
        <Button 
          onClick={handleRefresh} 
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            'Refresh'
          )}
        </Button>
      </div>

      {/* Metrics Grid */}
      <MetricGrid 
        metrics={data.metrics}
        settings={settings}
        layout={settings.layout}
      />
    </div>
  );
}