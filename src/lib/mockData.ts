import { QualityMetric, Project, QualityScore, HistoricalDataPoint, MetricCategory } from '@/types/metrics';

// Generate historical data points for the last 30 days
const generateHistoricalData = (
  baseValue: number, 
  volatility: number = 0.1,
  trend: 'up' | 'down' | 'stable' = 'stable',
  days: number = 30
): HistoricalDataPoint[] => {
  const data: HistoricalDataPoint[] = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    let trendMultiplier = 1;
    if (trend === 'up') {
      trendMultiplier = 1 + (days - i) * 0.002;
    } else if (trend === 'down') {
      trendMultiplier = 1 - (days - i) * 0.002;
    }
    
    const randomVariation = 1 + (Math.random() - 0.5) * volatility;
    const value = Math.max(0, Math.min(100, baseValue * trendMultiplier * randomVariation));
    
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.round(value * 100) / 100
    });
  }
  
  return data;
};

// Calculate trend information
const calculateTrend = (historical: HistoricalDataPoint[]): { trend: 'up' | 'down' | 'stable', percentage: number } => {
  if (historical.length < 2) return { trend: 'stable', percentage: 0 };
  
  const recent = historical.slice(-7).reduce((sum, point) => sum + point.value, 0) / 7;
  const previous = historical.slice(-14, -7).reduce((sum, point) => sum + point.value, 0) / 7;
  
  if (previous === 0) return { trend: 'stable', percentage: 0 };
  
  const percentageChange = ((recent - previous) / previous) * 100;
  
  if (Math.abs(percentageChange) < 2) {
    return { trend: 'stable', percentage: Math.round(percentageChange * 10) / 10 };
  }
  
  return {
    trend: percentageChange > 0 ? 'up' : 'down',
    percentage: Math.round(Math.abs(percentageChange) * 10) / 10
  };
};

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Frontend Dashboard',
    description: 'React-based user dashboard application',
    lastUpdated: new Date().toISOString()
  },
  {
    id: 'proj-2',
    name: 'API Gateway',
    description: 'Microservices API gateway service',
    lastUpdated: new Date().toISOString()
  },
  {
    id: 'proj-3',
    name: 'Mobile App',
    description: 'Cross-platform mobile application',
    lastUpdated: new Date().toISOString()
  },
  {
    id: 'proj-4',
    name: 'Data Pipeline',
    description: 'ETL data processing pipeline',
    lastUpdated: new Date().toISOString()
  }
];

const createMetric = (
  id: string,
  name: string,
  baseValue: number,
  unit: string,
  category: MetricCategory,
  description: string,
  target?: number,
  trendDirection: 'up' | 'down' | 'stable' = 'stable',
  severity?: 'low' | 'medium' | 'high' | 'critical'
): QualityMetric => {
  const historical = generateHistoricalData(baseValue, 0.15, trendDirection);
  const trendInfo = calculateTrend(historical);
  
  return {
    id,
    name,
    value: historical[historical.length - 1].value,
    unit,
    trend: trendInfo.trend,
    trendPercentage: trendInfo.percentage,
    category,
    severity,
    target,
    description,
    lastUpdated: new Date().toISOString(),
    historical
  };
};

export const mockQualityMetrics: QualityMetric[] = [
  createMetric(
    'code-coverage',
    'Code Coverage',
    78.5,
    '%',
    'testing',
    'Percentage of code covered by automated tests',
    85,
    'up'
  ),
  createMetric(
    'bug-density',
    'Bug Density',
    2.3,
    'bugs/KLOC',
    'code-quality',
    'Number of bugs per thousand lines of code',
    1.5,
    'down',
    'medium'
  ),
  createMetric(
    'cyclomatic-complexity',
    'Cyclomatic Complexity',
    8.2,
    'avg',
    'maintainability',
    'Average cyclomatic complexity across codebase',
    10,
    'stable'
  ),
  createMetric(
    'technical-debt',
    'Technical Debt',
    45.2,
    'hours',
    'maintainability',
    'Estimated time to resolve all technical debt',
    30,
    'up',
    'high'
  ),
  createMetric(
    'test-pass-rate',
    'Test Pass Rate',
    96.8,
    '%',
    'testing',
    'Percentage of tests passing in latest build',
    98,
    'stable'
  ),
  createMetric(
    'code-quality-score',
    'Code Quality Score',
    82.4,
    '/100',
    'code-quality',
    'Overall code quality score based on multiple factors',
    85,
    'up'
  ),
  createMetric(
    'security-vulnerabilities',
    'Security Vulnerabilities',
    3,
    'count',
    'security',
    'Number of known security vulnerabilities',
    0,
    'down',
    'critical'
  ),
  createMetric(
    'performance-score',
    'Performance Score',
    89.1,
    '/100',
    'performance',
    'Application performance score',
    90,
    'up'
  ),
  createMetric(
    'code-duplication',
    'Code Duplication',
    4.7,
    '%',
    'code-quality',
    'Percentage of duplicated code',
    3,
    'stable',
    'low'
  ),
  createMetric(
    'maintainability-index',
    'Maintainability Index',
    76.3,
    '/100',
    'maintainability',
    'How easily the codebase can be maintained',
    80,
    'up'
  ),
  createMetric(
    'reliability-score',
    'Reliability Score',
    91.7,
    '/100',
    'reliability',
    'System reliability and uptime score',
    95,
    'stable'
  ),
  createMetric(
    'deployment-frequency',
    'Deployment Frequency',
    4.2,
    'per week',
    'reliability',
    'Average number of deployments per week',
    5,
    'up'
  )
];

export const mockQualityScore: QualityScore = {
  overall: 84.2,
  codeQuality: 82.1,
  testing: 87.6,
  performance: 89.1,
  security: 76.8,
  maintainability: 79.3,
  reliability: 91.7,
  lastCalculated: new Date().toISOString()
};

// Function to simulate real-time updates
export const updateMetricValues = (metrics: QualityMetric[]): QualityMetric[] => {
  return metrics.map(metric => {
    // Small random variation
    const variation = (Math.random() - 0.5) * 0.02; // ±1% variation
    const newValue = Math.max(0, Math.min(100, metric.value * (1 + variation)));
    
    // Update historical data
    const newHistorical = [...metric.historical];
    const today = new Date().toISOString().split('T')[0];
    
    // Update today's value or add new point
    const todayIndex = newHistorical.findIndex(point => point.date === today);
    if (todayIndex >= 0) {
      newHistorical[todayIndex].value = newValue;
    } else {
      newHistorical.push({ date: today, value: newValue });
      // Keep only last 30 days
      if (newHistorical.length > 30) {
        newHistorical.shift();
      }
    }
    
    // Recalculate trend
    const trendInfo = calculateTrend(newHistorical);
    
    return {
      ...metric,
      value: Math.round(newValue * 100) / 100,
      trend: trendInfo.trend,
      trendPercentage: trendInfo.percentage,
      historical: newHistorical,
      lastUpdated: new Date().toISOString()
    };
  });
};

// Get metrics by category
export const getMetricsByCategory = (metrics: QualityMetric[], category: MetricCategory): QualityMetric[] => {
  return metrics.filter(metric => metric.category === category);
};

// Get metrics by severity
export const getMetricsBySeverity = (
  metrics: QualityMetric[], 
  severities: ('low' | 'medium' | 'high' | 'critical')[]
): QualityMetric[] => {
  return metrics.filter(metric => 
    metric.severity && severities.includes(metric.severity)
  );
};

// Filter metrics by date range
export const filterMetricsByDateRange = (
  metrics: QualityMetric[],
  startDate: string,
  endDate: string
): QualityMetric[] => {
  return metrics.map(metric => ({
    ...metric,
    historical: metric.historical.filter(point => 
      point.date >= startDate && point.date <= endDate
    )
  }));
};