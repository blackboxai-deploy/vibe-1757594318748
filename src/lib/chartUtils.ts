import { ChartConfig } from '@/types/metrics';

export const defaultChartColors = {
  primary: '#3b82f6',
  secondary: '#64748b',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#06b6d4',
  purple: '#8b5cf6',
  pink: '#ec4899',
  teal: '#14b8a6',
  orange: '#f97316'
};

export const getChartConfig = (type: ChartConfig['type']): Partial<ChartConfig> => {
  const baseConfig = {
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    responsive: true,
    height: 300
  };

  switch (type) {
    case 'line':
      return {
        ...baseConfig,
        colors: [defaultChartColors.primary, defaultChartColors.secondary],
        height: 250
      };
    
    case 'bar':
      return {
        ...baseConfig,
        colors: [defaultChartColors.primary],
        height: 300
      };
    
    case 'area':
      return {
        ...baseConfig,
        colors: [defaultChartColors.primary, defaultChartColors.secondary],
        height: 250
      };
    
    case 'gauge':
      return {
        ...baseConfig,
        showGrid: false,
        showLegend: false,
        colors: [defaultChartColors.success, defaultChartColors.warning, defaultChartColors.error],
        height: 200
      };
    
    case 'pie':
      return {
        ...baseConfig,
        showGrid: false,
        colors: [
          defaultChartColors.primary,
          defaultChartColors.secondary,
          defaultChartColors.success,
          defaultChartColors.warning,
          defaultChartColors.error,
          defaultChartColors.purple
        ],
        height: 300
      };
    
    default:
      return baseConfig;
  }
};

export const formatValue = (value: number, unit: string): string => {
  if (unit === '%') {
    return `${value.toFixed(1)}%`;
  }
  
  if (unit === '/100') {
    return `${value.toFixed(1)}/100`;
  }
  
  if (unit === 'count' || unit === 'avg') {
    return value.toFixed(0);
  }
  
  if (unit === 'hours') {
    if (value < 1) {
      return `${(value * 60).toFixed(0)}min`;
    }
    if (value > 24) {
      return `${(value / 24).toFixed(1)}d`;
    }
    return `${value.toFixed(1)}h`;
  }
  
  if (unit === 'bugs/KLOC') {
    return `${value.toFixed(1)}`;
  }
  
  if (unit === 'per week') {
    return `${value.toFixed(1)}/week`;
  }
  
  return `${value.toFixed(1)} ${unit}`;
};

export const getTrendColor = (
  trend: 'up' | 'down' | 'stable',
  isPositiveTrend: boolean = true
): string => {
  if (trend === 'stable') {
    return defaultChartColors.secondary;
  }
  
  if (isPositiveTrend) {
    return trend === 'up' ? defaultChartColors.success : defaultChartColors.error;
  } else {
    return trend === 'up' ? defaultChartColors.error : defaultChartColors.success;
  }
};

export const getSeverityColor = (severity: 'low' | 'medium' | 'high' | 'critical'): string => {
  switch (severity) {
    case 'low':
      return defaultChartColors.success;
    case 'medium':
      return defaultChartColors.warning;
    case 'high':
      return defaultChartColors.error;
    case 'critical':
      return '#dc2626'; // Darker red for critical
    default:
      return defaultChartColors.secondary;
  }
};

export const getCategoryColor = (category: string): string => {
  const categoryColors: Record<string, string> = {
    'code-quality': defaultChartColors.primary,
    'testing': defaultChartColors.success,
    'performance': defaultChartColors.info,
    'security': defaultChartColors.error,
    'maintainability': defaultChartColors.orange,
    'reliability': defaultChartColors.purple
  };
  
  return categoryColors[category] || defaultChartColors.secondary;
};

export const generateGradient = (color: string, id: string): string => {
  return `url(#${id})`;
};

export const createGradientDef = (color: string, id: string) => {
  return {
    id,
    color,
    stops: [
      { offset: "5%", stopColor: color, stopOpacity: 0.8 },
      { offset: "95%", stopColor: color, stopOpacity: 0.1 }
    ]
  };
};

export const formatTooltipValue = (value: number, name: string, unit: string) => {
  const formattedValue = formatValue(value, unit);
  return [formattedValue, name];
};

export const formatAxisValue = (value: number, unit: string): string => {
  if (unit === '%' || unit === '/100') {
    return `${value}`;
  }
  
  if (unit === 'hours' && value > 24) {
    return `${(value / 24).toFixed(0)}d`;
  }
  
  return value.toString();
};

export const calculateGaugeValue = (value: number, target?: number): {
  percentage: number;
  color: string;
  status: 'good' | 'warning' | 'critical';
} => {
  let percentage = value;
  let status: 'good' | 'warning' | 'critical' = 'good';
  
  if (target) {
    percentage = Math.min(100, (value / target) * 100);
    
    if (percentage < 50) {
      status = 'critical';
    } else if (percentage < 80) {
      status = 'warning';
    } else {
      status = 'good';
    }
  } else {
    if (value < 50) {
      status = 'critical';
    } else if (value < 80) {
      status = 'warning';
    }
  }
  
  const color = status === 'good' 
    ? defaultChartColors.success 
    : status === 'warning' 
    ? defaultChartColors.warning 
    : defaultChartColors.error;
  
  return { percentage, color, status };
};

export const getMetricIconColor = (value: number, target?: number): string => {
  if (!target) return defaultChartColors.primary;
  
  const ratio = value / target;
  
  if (ratio >= 0.9) return defaultChartColors.success;
  if (ratio >= 0.7) return defaultChartColors.warning;
  return defaultChartColors.error;
};

export const formatDateForChart = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};