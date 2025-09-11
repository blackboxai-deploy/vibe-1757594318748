'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HistoricalDataPoint } from '@/types/metrics';
import { formatDateForChart, formatValue } from '@/lib/chartUtils';

interface MetricChartProps {
  data: HistoricalDataPoint[];
  type?: 'line' | 'area';
  color?: string;
  height?: number;
  showGrid?: boolean;
  showAxes?: boolean;
  showTooltip?: boolean;
  unit?: string;
}

export default function MetricChart({
  data,
  color = '#3b82f6',
  height = 200,
  showGrid = true,
  showAxes = true,
  showTooltip = true,
  unit = ''
}: MetricChartProps) {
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
          <p className="text-sm font-medium">{`Date: ${label}`}</p>
          <p className="text-sm" style={{ color: payload[0].color }}>
            {`Value: ${formatValue(payload[0].value, unit)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          {showGrid && (
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          )}
          
          {showAxes && (
            <>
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
                domain={['dataMin - 5', 'dataMax + 5']}
              />
            </>
          )}
          
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          
          <Line
            type="monotone"
            dataKey="displayValue"
            stroke={color}
            strokeWidth={2}
            dot={false}
            activeDot={{ 
              r: 4, 
              stroke: color, 
              strokeWidth: 2, 
              fill: 'white' 
            }}
          />
          
          {/* Target line if available */}
          {data[0]?.target && (
            <Line
              type="monotone"
              dataKey="target"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
              activeDot={false}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}