import { useState, useEffect, useCallback } from 'react';
import { QualityMetric, DashboardData, FilterOptions } from '@/types/metrics';
import { 
  mockQualityMetrics, 
  mockProjects, 
  mockQualityScore, 
  updateMetricValues,
  getMetricsByCategory,
  getMetricsBySeverity,
  filterMetricsByDateRange 
} from '@/lib/mockData';

export function useDashboardData(
  filters?: FilterOptions,
  refreshInterval: number = 30
) {
  const [data, setData] = useState<DashboardData>({
    metrics: mockQualityMetrics,
    projects: mockProjects,
    qualityScore: mockQualityScore,
    lastRefresh: new Date().toISOString(),
    isLoading: false
  });

  // Apply filters to data
  const applyFilters = useCallback((
    baseMetrics: QualityMetric[],
    appliedFilters?: FilterOptions
  ): QualityMetric[] => {
    let filteredMetrics = [...baseMetrics];

    if (!appliedFilters) return filteredMetrics;

    // Filter by categories
    if (appliedFilters.categories && appliedFilters.categories.length > 0) {
      filteredMetrics = filteredMetrics.filter(metric =>
        appliedFilters.categories.includes(metric.category)
      );
    }

    // Filter by severities
    if (appliedFilters.severities && appliedFilters.severities.length > 0) {
      filteredMetrics = getMetricsBySeverity(filteredMetrics, appliedFilters.severities);
    }

    // Filter by date range
    if (appliedFilters.dateRange) {
      filteredMetrics = filterMetricsByDateRange(
        filteredMetrics,
        appliedFilters.dateRange.start,
        appliedFilters.dateRange.end
      );
    }

    return filteredMetrics;
  }, []);

  // Refresh data with real-time updates
  const refreshData = useCallback(() => {
    setData(prevData => {
      const updatedMetrics = updateMetricValues(prevData.metrics);
      const filteredMetrics = applyFilters(updatedMetrics, filters);
      
      return {
        ...prevData,
        metrics: filteredMetrics,
        lastRefresh: new Date().toISOString()
      };
    });
  }, [filters, applyFilters]);

  // Manual refresh function
  const manualRefresh = useCallback(async () => {
    setData(prev => ({ ...prev, isLoading: true }));
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedMetrics = updateMetricValues(mockQualityMetrics);
    const filteredMetrics = applyFilters(updatedMetrics, filters);
    
    setData({
      metrics: filteredMetrics,
      projects: mockProjects,
      qualityScore: {
        ...mockQualityScore,
        lastCalculated: new Date().toISOString()
      },
      lastRefresh: new Date().toISOString(),
      isLoading: false
    });
  }, [filters, applyFilters]);

  // Set up automatic refresh interval
  useEffect(() => {
    if (refreshInterval <= 0) return;

    const interval = setInterval(refreshData, refreshInterval * 1000);
    return () => clearInterval(interval);
  }, [refreshData, refreshInterval]);

  // Apply filters when they change
  useEffect(() => {
    const filteredMetrics = applyFilters(mockQualityMetrics, filters);
    setData(prev => ({
      ...prev,
      metrics: filteredMetrics
    }));
  }, [filters, applyFilters]);

  return {
    data,
    refreshData: manualRefresh,
    isLoading: data.isLoading
  };
}

// Hook for getting metrics by category
export function useMetricsByCategory(category: string) {
  const [metrics, setMetrics] = useState<QualityMetric[]>([]);

  useEffect(() => {
    const categoryMetrics = getMetricsByCategory(mockQualityMetrics, category as any);
    setMetrics(categoryMetrics);
  }, [category]);

  return metrics;
}

// Hook for real-time metric updates
export function useRealTimeMetrics(metricIds: string[], interval: number = 5) {
  const [metrics, setMetrics] = useState<QualityMetric[]>([]);

  useEffect(() => {
    // Get initial metrics
    const initialMetrics = mockQualityMetrics.filter(metric => 
      metricIds.includes(metric.id)
    );
    setMetrics(initialMetrics);

    // Set up real-time updates
    const updateInterval = setInterval(() => {
      setMetrics(prev => updateMetricValues(prev));
    }, interval * 1000);

    return () => clearInterval(updateInterval);
  }, [metricIds, interval]);

  return metrics;
}