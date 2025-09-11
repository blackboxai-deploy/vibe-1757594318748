'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { QualityMetric } from '@/types/metrics';
import { formatValue, getCategoryColor } from '@/lib/chartUtils';

interface ComparisonChartProps {
  metrics: QualityMetric[];
  title: string;
  height?: number;
}

export default function ComparisonChart({ metrics, title, height = 400 }: ComparisonChartProps) {
  // Transform metrics data for chart
  const chartData = metrics.map(metric => ({
    name: metric.name.replace(/\s+/g, '\n'), // Break long names
    value: metric.value,
    target: metric.target,
    unit: metric.unit,
    category: metric.category,
    color: getCategoryColor(metric.category),
    fullName: metric.name
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium">{data.fullName}</p>
          <p className="text-sm" style={{ color: data.color }}>
            {`Value: ${formatValue(data.value, data.unit)}`}
          </p>
          {data.target && (
            <p className="text-sm text-muted-foreground">
              {`Target: ${formatValue(data.target, data.unit)}`}
            </p>
          )}
          <p className="text-xs text-muted-foreground capitalize">
            {data.category.replace('-', ' ')}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomBar = (props: any) => {
    const { fill, ...rest } = props;
    return <Bar {...rest} fill={props.payload.color} />;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="text-sm text-muted-foreground">
          {metrics.length} metrics
        </div>
      </div>
      
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              opacity={0.3} 
            />
            
            <XAxis 
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Bar 
              dataKey="value" 
              radius={[4, 4, 0, 0]}
              shape={<CustomBar />}
            />
            
            {/* Show target lines for metrics that have them */}
            {chartData
              .filter(item => item.target)
              .map((item, index) => (
                <ReferenceLine 
                  key={index}
                  y={item.target} 
                  stroke="hsl(var(--muted-foreground))"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                />
              ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center">
        {Array.from(new Set(metrics.map(m => m.category))).map(category => (
          <div key={category} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: getCategoryColor(category) }}
            />
            <span className="text-sm text-muted-foreground capitalize">
              {category.replace('-', ' ')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}