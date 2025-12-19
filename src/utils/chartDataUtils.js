/**
 * Chart Data Utilities for Buyer Dashboard
 * Provides mock data generators and formatting functions for dashboard charts
 */

/**
 * Format number as currency (USD)
 * @param {number} value - Numeric value to format
 * @param {boolean} compact - Use compact notation (e.g., $125K)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (value, compact = false) => {
  if (compact) {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`
    }
    return `$${value}`
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

/**
 * Format number as percentage
 * @param {number} value - Numeric value (0-100)
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 0) => {
  return `${value.toFixed(decimals)}%`
}

/**
 * Calculate percentage
 * @param {number} part - Part value
 * @param {number} total - Total value
 * @returns {number} Percentage value
 */
export const calculatePercentage = (part, total) => {
  if (total === 0) return 0
  return Math.round((part / total) * 100)
}

/**
 * Generate mock data for properties saved by location
 * Based on guide specification (lines 93-111)
 * @returns {Array} Location distribution data
 */
export const generateLocationData = () => {
  return [
    { location: 'Accra', count: 12, percentage: 48 },
    { location: 'Kumasi', count: 8, percentage: 32 },
    { location: 'Tema', count: 5, percentage: 20 },
  ]
}

/**
 * Generate mock data for property type distribution
 * Based on guide specification (lines 180-199)
 * @returns {Array} Property type distribution data
 */
export const generatePropertyTypeData = () => {
  return [
    { property_type: 'Residential Land', count: 15, percentage: 60 },
    { property_type: 'Commercial Land', count: 7, percentage: 28 },
    { property_type: 'Mixed-Use', count: 3, percentage: 12 },
  ]
}

/**
 * Generate mock data for budget range analysis
 * Based on guide specification (lines 287-327)
 * @returns {Array} Budget range distribution data
 */
export const generateBudgetRangeData = () => {
  return [
    { budget_range: '$0-50K', min: 0, max: 50000, count: 3, percentage: 12 },
    { budget_range: '$50-100K', min: 50000, max: 100000, count: 8, percentage: 32 },
    { budget_range: '$100-200K', min: 100000, max: 200000, count: 10, percentage: 40 },
    { budget_range: '$200-500K', min: 200000, max: 500000, count: 4, percentage: 16 },
    { budget_range: '$500K+', min: 500000, max: null, count: 0, percentage: 0 },
  ]
}

/**
 * Generate mock data for dashboard summary stats
 * Based on guide specification (lines 450-477)
 * @returns {Object} Dashboard summary statistics
 */
export const generateDashboardStats = () => {
  return {
    total_saved_properties: 25,
    saved_properties_change: {
      current_month: 25,
      previous_month: 22,
      change: 3,
      percentage: 13.6,
    },
    average_price: {
      saved_properties: 127500,
      market_average: 125000,
      difference: 2500,
    },
    budget: {
      allocated: 500000,
      total_budget: 1500000,
      percentage: 33,
      remaining: 1000000,
    },
    active_searches: {
      count: 8,
      alerts_today: 3,
    },
  }
}

/**
 * Generate mock market trend data (for existing chart)
 * @returns {Array} Market trend data
 */
export const generateMarketTrendData = () => {
  return [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 4500 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 5500 },
  ]
}

/**
 * Transform location data for recharts format
 * @param {Array} data - Raw location data
 * @returns {Array} Transformed data with name and value keys
 */
export const transformLocationDataForChart = (data) => {
  return data.map(item => ({
    name: item.location,
    value: item.count,
    percentage: item.percentage,
  }))
}

/**
 * Transform property type data for recharts format
 * @param {Array} data - Raw property type data
 * @returns {Array} Transformed data with name and value keys
 */
export const transformPropertyTypeDataForChart = (data) => {
  return data.map(item => ({
    name: item.property_type,
    value: item.count,
    percentage: item.percentage,
  }))
}

/**
 * Transform budget range data for recharts format
 * @param {Array} data - Raw budget range data
 * @returns {Array} Transformed data with name and value keys
 */
export const transformBudgetRangeDataForChart = (data) => {
  return data.map(item => ({
    name: item.budget_range,
    value: item.count,
    percentage: item.percentage,
  }))
}
/**
 * Generate mock data for seller dashboard quick stats
 * Based on guide specification (lines 435-460)
 * @returns {Object} Seller dashboard summary statistics
 */
export const generateSellerStats = () => {
  return {
    active_listings: {
      current: 8,
      previous_month: 6,
      change: 2,
      percentage: 33,
      trend: 'up'
    },
    total_inquiries: {
      all_time: 23,
      this_month: 8,
      last_month: 5,
      percentage_change: 60,
      trend: 'up'
    },
    portfolio_value: {
      total: 3750000,
      active_count: 8,
      average_price: 468750,
      trend: 'up'
    },
    price_per_acre: {
      seller_average: 62500,
      market_average: 60000,
      premium_percentage: 4.2,
      trend: 'up'
    }
  }
}

/**
 * Generate mock data for listing performance
 * Based on guide specification (lines 187-209)
 * @returns {Array} Listing performance data
 */
export const generateListingPerformanceData = () => {
  return [
    {
      property_id: 'PROP_001',
      name: 'Cantonments, Accra',
      views: 342,
      inquiries: 8,
      conversion_rate: 2.3,
      days_listed: 45,
      price: 250000
    },
    {
      property_id: 'PROP_002',
      name: 'Ridge, Accra',
      views: 218,
      inquiries: 5,
      conversion_rate: 2.3,
      days_listed: 32,
      price: 180000
    },
    {
      property_id: 'PROP_003',
      name: 'Weija, Accra',
      views: 156,
      inquiries: 2,
      conversion_rate: 1.3,
      days_listed: 15,
      price: 95000
    },
    {
      property_id: 'PROP_004',
      name: 'Kumasi Downtown',
      views: 145,
      inquiries: 3,
      conversion_rate: 2.1,
      days_listed: 28,
      price: 120000
    },
    {
      property_id: 'PROP_005',
      name: 'Tema New Town',
      views: 98,
      inquiries: 1,
      conversion_rate: 1.0,
      days_listed: 10,
      price: 85000
    }
  ]
}

/**
 * Generate mock data for inquiry timeline
 * Based on guide specification (lines 296-317)
 * @returns {Array} Inquiry timeline data
 */
export const generateInquiryTimelineData = () => {
  const data = []
  const today = new Date()
  for (let i = 30; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    // Generate somewhat random but realistic data
    const views = Math.floor(Math.random() * 20) + 5
    const inquiries = Math.floor(Math.random() * 3)
    
    data.push({
      date: date.toISOString().split('T')[0],
      displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      views: views,
      inquiries: inquiries,
      conversion: views > 0 ? ((inquiries / views) * 100).toFixed(1) : 0
    })
  }
  return data
}

/**
 * Generate mock data for active listings distribution
 * Based on guide specification (lines 87-104)
 * @returns {Array} Active listings distribution data
 */
export const generateActiveListingsData = () => {
  return [
    { name: 'Active', value: 8, color: '#10B981' },
    { name: 'Pending', value: 2, color: '#F59E0B' },
    { name: 'Draft', value: 1, color: '#6B7280' },
    { name: 'Sold', value: 1, color: '#3B82F6' }
  ]
}

