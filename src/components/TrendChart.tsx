'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { HistoricalDataPoint } from '@/types/metrics';
import { formatDateForChart, formatValue } from '@/lib/chartUtils';

interface TrendChartProps {
  data: HistoricalDataPoint[];
  title: string;
  color?: string;
  unit?: string;
  target?: number;
  height?: number;
}

export default function TrendChart({
  data,
  title,
  color = '#3b82f6',
  unit = '',
  target,
  height = 300
}: TrendChartProps) {
  // Transform data for chart
  const chartData = data.map(point => ({
    ...point,
    date: formatDateForChart(point.date),
    displayValue: point.value
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium">{`${label}`}</p>
          <p className="text-sm" style={{ color: payload[0].color }}>
            {`${title}: ${formatValue(payload[0].value, unit)}`}
          </p>
          {target && (
            <p className="text-sm text-muted-foreground">
              {`Target: ${formatValue(target, unit)}`}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const minValue = Math.min(...data.map(d => d.value));
  const maxValue = Math.max(...data.map(d => d.value));
  const padding = (maxValue - minValue) * 0.1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="text-sm text-muted-foreground">
          Last 30 days
        </div>
      </div>
      
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart 
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              opacity={0.3} 
            />
            
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
              domain={[minValue - padding, maxValue + padding]}
              tickFormatter={(value) => formatValue(value, unit)}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* Target reference line */}
            {target && (
              <ReferenceLine 
                y={target} 
                stroke="hsl(var(--muted-foreground))"
                strokeDasharray="5 5"
                strokeWidth={2}
              />
            )}
            
            <Line
              type="monotone"
              dataKey="displayValue"
              stroke={color}
              strokeWidth={3}
              dot={{ fill: color, strokeWidth: 2, r: 4 }}
              activeDot={{ 
                r: 6, 
                stroke: color, 
                strokeWidth: 2, 
                fill: 'white' 
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="space-y-1">
          <div className="text-sm text-muted-foreground">Current</div>
          <div className="text-lg font-semibold">
            {formatValue(data[data.length - 1]?.value || 0, unit)}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="text-sm text-muted-foreground">Average</div>
          <div className="text-lg font-semibold">
            {formatValue(data.reduce((sum, point) => sum + point.value, 0) / data.length, unit)}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="text-sm text-muted-foreground">
            {target ? 'Progress' : 'Peak'}
          </div>
          <div className="text-lg font-semibold">
            {target 
              ? `${Math.round((data[data.length - 1]?.value || 0) / target * 100)}%`
              : formatValue(maxValue, unit)
            }
          </div>
        </div>
      </div>
    </div>
  );
}