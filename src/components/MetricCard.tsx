'use client';

import { MetricCardProps } from '@/types/metrics';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import MetricChart from '@/components/MetricChart';
import { formatValue, getTrendColor, getSeverityColor } from '@/lib/chartUtils';
import { TrendingUp, TrendingDown, Minus, Target } from 'lucide-react';

export default function MetricCard({ 
  metric, 
  size = 'medium',
  showChart = true,
  showTrend = true,
  onClick,
  isDragging = false
}: MetricCardProps) {
  const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Minus;
  const isPositiveTrend = ['code-coverage', 'test-pass-rate', 'code-quality-score', 'performance-score', 'maintainability-index', 'reliability-score'].includes(metric.id);
  const trendColor = getTrendColor(metric.trend, isPositiveTrend);

  const cardSizes = {
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8'
  };

  const valueSizes = {
    small: 'text-lg',
    medium: 'text-2xl',
    large: 'text-3xl'
  };

  return (
    <Card 
      className={`transition-all duration-200 hover:shadow-md cursor-pointer ${
        isDragging ? 'opacity-50 rotate-2' : ''
      } ${
        onClick ? 'hover:shadow-lg' : ''
      }`}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-semibold text-sm leading-none">{metric.name}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {metric.description}
            </p>
          </div>
          {metric.severity && (
            <Badge 
              variant="outline" 
              className="ml-2"
              style={{ 
                borderColor: getSeverityColor(metric.severity),
                color: getSeverityColor(metric.severity)
              }}
            >
              {metric.severity}
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className={cardSizes[size]}>
        <div className="space-y-4">
          {/* Value and Trend */}
          <div className="flex items-end justify-between">
            <div>
              <div className={`font-bold ${valueSizes[size]}`}>
                {formatValue(metric.value, metric.unit)}
              </div>
              {metric.target && (
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <Target className="h-3 w-3 mr-1" />
                  Target: {formatValue(metric.target, metric.unit)}
                </div>
              )}
            </div>
            
            {showTrend && metric.trend !== 'stable' && (
              <div className="flex items-center text-sm" style={{ color: trendColor }}>
                <TrendIcon className="h-4 w-4 mr-1" />
                {metric.trendPercentage.toFixed(1)}%
              </div>
            )}
          </div>

          {/* Progress Bar (for metrics with targets) */}
          {metric.target && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{Math.round((metric.value / metric.target) * 100)}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    metric.value >= metric.target 
                      ? 'bg-green-500' 
                      : metric.value >= metric.target * 0.8 
                      ? 'bg-yellow-500' 
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(100, (metric.value / metric.target) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Mini Chart */}
          {showChart && metric.historical.length > 1 && (
            <div className="h-16">
              <MetricChart
                data={metric.historical}
                type="line"
                showGrid={false}
                showAxes={false}
                showTooltip={true}
                color={trendColor}
                height={64}
              />
            </div>
          )}

          {/* Last Updated */}
          <div className="text-xs text-muted-foreground">
            Updated {new Date(metric.lastUpdated).toLocaleTimeString()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}