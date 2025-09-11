'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface QualityGaugeProps {
  score: number;
  size?: number;
  showLabel?: boolean;
}

export default function QualityGauge({ score, size = 200, showLabel = true }: QualityGaugeProps) {
  const normalizedScore = Math.max(0, Math.min(100, score));
  
  // Create data for the gauge
  const data = [
    { name: 'Score', value: normalizedScore },
    { name: 'Remaining', value: 100 - normalizedScore }
  ];

  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 90) return '#10b981'; // green
    if (score >= 80) return '#22c55e'; // light green
    if (score >= 70) return '#eab308'; // yellow
    if (score >= 60) return '#f59e0b'; // orange
    if (score >= 50) return '#f97316'; // dark orange
    return '#ef4444'; // red
  };

  const scoreColor = getScoreColor(normalizedScore);
  const remainingColor = '#e5e7eb'; // light gray

  const getScoreStatus = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Fair';
    if (score >= 60) return 'Poor';
    return 'Critical';
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="relative" style={{ width: size, height: size }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              startAngle={180}
              endAngle={0}
              innerRadius={size * 0.25}
              outerRadius={size * 0.4}
              paddingAngle={0}
              dataKey="value"
            >
              <Cell fill={scoreColor} />
              <Cell fill={remainingColor} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        {/* Score text in the center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl font-bold" style={{ color: scoreColor }}>
            {normalizedScore.toFixed(1)}
          </div>
          <div className="text-xs text-muted-foreground">/ 100</div>
        </div>
      </div>

      {showLabel && (
        <div className="text-center">
          <div className="text-sm font-medium" style={{ color: scoreColor }}>
            {getScoreStatus(normalizedScore)}
          </div>
          <div className="text-xs text-muted-foreground">Quality Score</div>
        </div>
      )}
    </div>
  );
}