export interface QualityMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
  category: MetricCategory;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  target?: number;
  description: string;
  lastUpdated: string;
  historical: HistoricalDataPoint[];
}

export interface HistoricalDataPoint {
  date: string;
  value: number;
  target?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  lastUpdated: string;
}

export interface FilterOptions {
  dateRange: {
    start: string;
    end: string;
  };
  projects: string[];
  categories: MetricCategory[];
  severities: ('low' | 'medium' | 'high' | 'critical')[];
  quickFilter?: 'last7days' | 'lastMonth' | 'lastQuarter' | 'custom';
}

export interface DashboardSettings {
  theme: 'light' | 'dark' | 'system';
  layout: 'compact' | 'comfortable' | 'spacious';
  visibleMetrics: string[];
  widgetOrder: string[];
  chartColors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
  };
  refreshInterval: number; // in seconds
  showTrends: boolean;
  showTargets: boolean;
}

export interface MetricCardProps {
  metric: QualityMetric;
  size?: 'small' | 'medium' | 'large';
  showChart?: boolean;
  showTrend?: boolean;
  onClick?: () => void;
  isDragging?: boolean;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'area' | 'gauge' | 'pie';
  colors: string[];
  showGrid: boolean;
  showLegend: boolean;
  showTooltip: boolean;
  height: number;
  responsive: boolean;
}

export type MetricCategory = 
  | 'code-quality' 
  | 'testing' 
  | 'performance' 
  | 'security' 
  | 'maintainability' 
  | 'reliability';

export interface QualityScore {
  overall: number;
  codeQuality: number;
  testing: number;
  performance: number;
  security: number;
  maintainability: number;
  reliability: number;
  lastCalculated: string;
}

export interface DashboardData {
  metrics: QualityMetric[];
  projects: Project[];
  qualityScore: QualityScore;
  lastRefresh: string;
  isLoading: boolean;
}

export interface ExportOptions {
  format: 'pdf' | 'csv' | 'json' | 'png';
  includeCharts: boolean;
  dateRange: {
    start: string;
    end: string;
  };
  metrics: string[];
}