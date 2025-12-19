import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'

import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import ComparativeAnalyticsCard from '../../components/dashboard/ComparativeAnalyticsCard'
import {

    Download,
    Calendar,
    Filter
} from 'lucide-react'
import { Button } from '../../components/ui/Button'

export default function Analytics() {
    const [dateRange, setDateRange] = useState('monthly')

    // Mock data for analytics
    const userGrowthData = [
        { name: 'Jan', value: 40 },
        { name: 'Feb', value: 65 },
        { name: 'Mar', value: 50 },
        { name: 'Apr', value: 85 },
        { name: 'May', value: 95 },
        { name: 'Jun', value: 120 },
    ]

    const previousUserGrowthData = [
        { name: 'Jan', value: 35 },
        { name: 'Feb', value: 55 },
        { name: 'Mar', value: 45 },
        { name: 'Apr', value: 75 },
        { name: 'May', value: 85 },
        { name: 'Jun', value: 100 },
    ]

    const revenueData = [
        { name: 'Jan', value: 4000 },
        { name: 'Feb', value: 3000 },
        { name: 'Mar', value: 5000 },
        { name: 'Apr', value: 4500 },
        { name: 'May', value: 6000 },
        { name: 'Jun', value: 5500 },
    ]

    const previousRevenueData = [
        { name: 'Jan', value: 3500 },
        { name: 'Feb', value: 2800 },
        { name: 'Mar', value: 4500 },
        { name: 'Apr', value: 4000 },
        { name: 'May', value: 5500 },
        { name: 'Jun', value: 5000 },
    ]

    const userDistributionData = [
        { name: 'Buyers', value: 120 },
        { name: 'Sellers', value: 80 },
        { name: 'Surveyors', value: 25 },
        { name: 'Admins', value: 5 },
    ]

    const propertyTypeData = [
        { name: 'Residential', value: 45 },
        { name: 'Commercial', value: 30 },
        { name: 'Agricultural', value: 20 },
        { name: 'Industrial', value: 5 },
    ]

    const handleExport = () => {
        console.log('Export analytics clicked')
        alert('This would export the analytics data')
    }

    const handleDateRangeChange = (range) => {
        setDateRange(range)
        console.log('Date range changed to:', range)
    }

    const handleDrillDown = (chartTitle) => {
        console.log(`Drilling down into:`, chartTitle)
        alert(`Drill-down view for: ${chartTitle}`)
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <DashboardLayout role="admin">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Analytics Dashboard</h1>
                        <p className="text-gray-600 mt-1">Comprehensive insights and metrics</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={handleExport}
                        >
                            <Download className="h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </div>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
                        <Button
                            variant={dateRange === 'daily' ? 'primary' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('daily')}
                        >
                            Daily
                        </Button>
                        <Button
                            variant={dateRange === 'weekly' ? 'primary' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('weekly')}
                        >
                            Weekly
                        </Button>
                        <Button
                            variant={dateRange === 'monthly' ? 'primary' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('monthly')}
                        >
                            Monthly
                        </Button>
                        <Button
                            variant={dateRange === 'yearly' ? 'primary' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('yearly')}
                        >
                            Yearly
                        </Button>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Button variant="outline" className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Custom Range
                        </Button>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Button variant="outline" className="flex items-center gap-2">
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                        <ComparativeAnalyticsCard
                            title="User Growth"
                            currentValue={userGrowthData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousUserGrowthData.reduce((sum, item) => sum + item.value, 0)}
                            data={userGrowthData}
                            color="#208C82"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ComparativeAnalyticsCard
                            title="Revenue"
                            currentValue={revenueData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousRevenueData.reduce((sum, item) => sum + item.value, 0)}
                            data={revenueData}
                            color="#8B5CF6"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                        <AnalyticsCard
                            title="User Distribution"
                            data={userDistributionData}
                            type="pie"
                            description="Breakdown by user roles"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <AnalyticsCard
                            title="Property Types"
                            data={propertyTypeData}
                            type="bar"
                            color="#F59E0B"
                            description="Distribution by property type"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>
            </div>
        </DashboardLayout>
    )
}