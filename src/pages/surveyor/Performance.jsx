import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Button } from '../../components/ui/Button'
import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import ComparativeAnalyticsCard from '../../components/dashboard/ComparativeAnalyticsCard'
import {
    Download,
    Calendar,
    Filter
} from 'lucide-react'

export default function Performance() {
    const [dateRange, setDateRange] = useState('monthly')

    // Mock data for surveyor performance
    const tasksCompletedData = [
        { name: 'Jan', value: 8 },
        { name: 'Feb', value: 12 },
        { name: 'Mar', value: 15 },
        { name: 'Apr', value: 18 },
        { name: 'May', value: 22 },
        { name: 'Jun', value: 25 },
    ]

    const previousTasksCompletedData = [
        { name: 'Jan', value: 6 },
        { name: 'Feb', value: 10 },
        { name: 'Mar', value: 12 },
        { name: 'Apr', value: 15 },
        { name: 'May', value: 20 },
        { name: 'Jun', value: 22 },
    ]

    const averageRatingData = [
        { name: 'Jan', value: 4.2 },
        { name: 'Feb', value: 4.5 },
        { name: 'Mar', value: 4.7 },
        { name: 'Apr', value: 4.6 },
        { name: 'May', value: 4.8 },
        { name: 'Jun', value: 4.9 },
    ]

    const previousAverageRatingData = [
        { name: 'Jan', value: 4.0 },
        { name: 'Feb', value: 4.3 },
        { name: 'Mar', value: 4.5 },
        { name: 'Apr', value: 4.4 },
        { name: 'May', value: 4.6 },
        { name: 'Jun', value: 4.7 },
    ]

    const taskTypeData = [
        { name: 'Residential', value: 12 },
        { name: 'Commercial', value: 8 },
        { name: 'Agricultural', value: 5 },
        { name: 'Industrial', value: 3 },
    ]

    const onTimeCompletionData = [
        { name: 'On Time', value: 22 },
        { name: 'Delayed', value: 3 },
    ]

    const handleExport = () => {
        console.log('Export performance clicked')
        alert('This would export the performance data')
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
        <DashboardLayout role="surveyor">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Performance Dashboard</h1>
                        <p className="text-gray-600 mt-1">Track your survey performance and metrics</p>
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
                            title="Tasks Completed"
                            currentValue={tasksCompletedData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousTasksCompletedData.reduce((sum, item) => sum + item.value, 0)}
                            data={tasksCompletedData}
                            color="#208C82"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ComparativeAnalyticsCard
                            title="Average Rating"
                            currentValue={averageRatingData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousAverageRatingData.reduce((sum, item) => sum + item.value, 0)}
                            data={averageRatingData}
                            color="#8B5CF6"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                        <AnalyticsCard
                            title="Task Types"
                            data={taskTypeData}
                            type="pie"
                            description="Distribution by property type"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <AnalyticsCard
                            title="On-Time Completion"
                            data={onTimeCompletionData}
                            type="bar"
                            color="#10B981"
                            description="Tasks completed on time vs delayed"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>
            </div>
        </DashboardLayout>
    )
}