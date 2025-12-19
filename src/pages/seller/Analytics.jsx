import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import ComparativeAnalyticsCard from '../../components/dashboard/ComparativeAnalyticsCard'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import {
    BarChart3,
    Download,
    Calendar,
    Filter,
    FileText,
    FileSpreadsheet,
    TrendingUp,
    TrendingDown,
    Minus,
    Home,
    ChevronRight
} from 'lucide-react'

export default function Analytics() {
    const navigate = useNavigate()
    // location unused
    const [dateRange, setDateRange] = useState('monthly')
    const [showCustomDateModal, setShowCustomDateModal] = useState(false)
    const [showExportModal, setShowExportModal] = useState(false)
    const [showFilterModal, setShowFilterModal] = useState(false)
    const [customStartDate, setCustomStartDate] = useState('')
    const [customEndDate, setCustomEndDate] = useState('')
    const [selectedFilters, setSelectedFilters] = useState({
        propertyType: 'all',
        listingStatus: 'all'
    })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    // Mock data for seller analytics
    const listingViewsData = [
        { name: 'Jan', value: 120 },
        { name: 'Feb', value: 150 },
        { name: 'Mar', value: 180 },
        { name: 'Apr', value: 200 },
        { name: 'May', value: 250 },
        { name: 'Jun', value: 300 },
    ]

    const previousListingViewsData = [
        { name: 'Jan', value: 100 },
        { name: 'Feb', value: 130 },
        { name: 'Mar', value: 160 },
        { name: 'Apr', value: 180 },
        { name: 'May', value: 220 },
        { name: 'Jun', value: 270 },
    ]

    const earningsData = [
        { name: 'Jan', value: 2000 },
        { name: 'Feb', value: 3500 },
        { name: 'Mar', value: 4200 },
        { name: 'Apr', value: 3800 },
        { name: 'May', value: 5100 },
        { name: 'Jun', value: 6200 },
    ]

    const previousEarningsData = [
        { name: 'Jan', value: 1800 },
        { name: 'Feb', value: 3200 },
        { name: 'Mar', value: 3900 },
        { name: 'Apr', value: 3500 },
        { name: 'May', value: 4800 },
        { name: 'Jun', value: 5800 },
    ]

    const propertyTypeData = [
        { name: 'Residential', value: 5 },
        { name: 'Commercial', value: 3 },
        { name: 'Agricultural', value: 2 },
        { name: 'Industrial', value: 1 },
    ]

    const surveyStatusData = [
        { name: 'Completed', value: 8 },
        { name: 'In Progress', value: 3 },
        { name: 'Pending', value: 2 },
    ]

    // Calculate comparison metrics
    const calculateChange = (current, previous) => {
        const diff = current - previous
        const percentage = ((diff / previous) * 100).toFixed(1)
        return {
            value: diff,
            percentage: percentage,
            trend: diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral'
        }
    }

    const totalViews = listingViewsData.reduce((sum, item) => sum + item.value, 0)
    const previousTotalViews = previousListingViewsData.reduce((sum, item) => sum + item.value, 0)
    const viewsChange = calculateChange(totalViews, previousTotalViews)

    const totalEarnings = earningsData.reduce((sum, item) => sum + item.value, 0)
    const previousTotalEarnings = previousEarningsData.reduce((sum, item) => sum + item.value, 0)
    const earningsChange = calculateChange(totalEarnings, previousTotalEarnings)

    const handleExport = (format) => {
        console.log(`Exporting analytics as ${format}`)

        // Format data for export
        const exportData = {
            period: dateRange,
            dateRange: customStartDate && customEndDate ?
                `${customStartDate} to ${customEndDate}` : dateRange,
            totalViews,
            totalEarnings,
            viewsChange: `${viewsChange.percentage}%`,
            earningsChange: `${earningsChange.percentage}%`,
            propertyTypes: propertyTypeData,
            surveyStatus: surveyStatusData
        }

        if (format === 'csv') {
            // Create CSV
            let csvContent = "data:text/csv;charset=utf-8,"
            csvContent += "Metric,Value\n"
            csvContent += `Period,${exportData.period}\n`
            csvContent += `Total Views,${exportData.totalViews}\n`
            csvContent += `Views Change,${exportData.viewsChange}\n`
            csvContent += `Total Earnings,$${exportData.totalEarnings}\n`
            csvContent += `Earnings Change,${exportData.earningsChange}\n`

            const encodedUri = encodeURI(csvContent)
            const link = document.createElement("a")
            link.setAttribute("href", encodedUri)
            link.setAttribute("download", `analytics_${dateRange}_${Date.now()}.csv`)
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } else if (format === 'pdf') {
            alert('PDF export would be implemented with a library like jsPDF or similar')
        }

        setShowExportModal(false)
    }

    const handleDateRangeChange = (range) => {
        setDateRange(range)
        console.log('Date range changed to:', range)
    }

    const handleCustomDateRange = () => {
        if (customStartDate && customEndDate) {
            setDateRange('custom')
            setShowCustomDateModal(false)
            console.log(`Custom range: ${customStartDate} to ${customEndDate}`)
        } else {
            alert('Please select both start and end dates')
        }
    }

    const handleApplyFilters = () => {
        console.log('Applying filters:', selectedFilters)
        setShowFilterModal(false)
    }

    const handleDrillDown = (chartTitle) => {
        // Navigate based on what chart was clicked
        if (chartTitle === 'Listing Views') {
            navigate('/seller/listings')
        } else if (chartTitle === 'Earnings') {
            alert('Navigate to Earnings/Payments page')
        } else if (chartTitle === 'Property Types') {
            navigate('/seller/listings')
        } else if (chartTitle === 'Survey Status') {
            navigate('/seller/surveys')
        } else {
            console.log(`Drilling down into:`, chartTitle)
        }
    }



    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    const getTrendIcon = (trend) => {
        switch (trend) {
            case 'up':
                return <TrendingUp className="h-4 w-4" />
            case 'down':
                return <TrendingDown className="h-4 w-4" />
            default:
                return <Minus className="h-4 w-4" />
        }
    }

    const getTrendColor = (trend) => {
        switch (trend) {
            case 'up':
                return 'text-green-600'
            case 'down':
                return 'text-red-600'
            default:
                return 'text-gray-600'
        }
    }

    return (
        <DashboardLayout role="seller">
            <div className="space-y-6">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center text-sm text-gray-500">
                    <Home className="h-4 w-4 mr-2 text-gray-400" />
                    <span>Seller Dashboard</span>
                    <ChevronRight className="h-4 w-4 mx-2" />
                    <span className="text-gray-900 font-medium">Analytics</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Analytics Dashboard</h1>
                        <p className="text-gray-600 mt-1">Insights into your property listings and earnings</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={() => setShowExportModal(true)}
                        >
                            <Download className="h-4 w-4" />
                            Export
                        </Button>
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={() => navigate('/seller')}
                        >
                            <BarChart3 className="h-4 w-4" />
                            Dashboard
                        </Button>
                    </div>
                </div>

                {/* Key Metrics Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Total Views</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{totalViews.toLocaleString()}</p>
                                    <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${getTrendColor(viewsChange.trend)}`}>
                                        {getTrendIcon(viewsChange.trend)}
                                        {viewsChange.percentage}%
                                        <span className="text-gray-500 font-normal">vs last period</span>
                                    </div>
                                </div>
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <BarChart3 className="h-6 w-6 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Total Earnings</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">${totalEarnings.toLocaleString()}</p>
                                    <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${getTrendColor(earningsChange.trend)}`}>
                                        {getTrendIcon(earningsChange.trend)}
                                        {earningsChange.percentage}%
                                        <span className="text-gray-500 font-normal">vs last period</span>
                                    </div>
                                </div>
                                <div className="p-3 bg-green-100 rounded-lg">
                                    <TrendingUp className="h-6 w-6 text-green-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Avg. View/Listing</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{Math.round(totalViews / propertyTypeData.reduce((sum, p) => sum + p.value, 0))}</p>
                                    <p className="text-xs text-gray-500 mt-2">Across {propertyTypeData.reduce((sum, p) => sum + p.value, 0)} properties</p>
                                </div>
                                <div className="p-3 bg-purple-100 rounded-lg">
                                    <BarChart3 className="h-6 w-6 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Conversion Rate</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">12.5%</p>
                                    <p className="text-xs text-gray-500 mt-2">Views to inquiries</p>
                                </div>
                                <div className="p-3 bg-amber-100 rounded-lg">
                                    <TrendingUp className="h-6 w-6 text-amber-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
                        <Button
                            variant={dateRange === 'daily' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('daily')}
                        >
                            Daily
                        </Button>
                        <Button
                            variant={dateRange === 'weekly' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('weekly')}
                        >
                            Weekly
                        </Button>
                        <Button
                            variant={dateRange === 'monthly' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('monthly')}
                        >
                            Monthly
                        </Button>
                        <Button
                            variant={dateRange === 'yearly' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleDateRangeChange('yearly')}
                        >
                            Yearly
                        </Button>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Button
                            variant={dateRange === 'custom' ? 'default' : 'outline'}
                            className="flex items-center gap-2"
                            onClick={() => setShowCustomDateModal(true)}
                        >
                            <Calendar className="h-4 w-4" />
                            Custom Range
                        </Button>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={() => setShowFilterModal(true)}
                        >
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                        <ComparativeAnalyticsCard
                            title="Listing Views"
                            currentValue={totalViews}
                            previousValue={previousTotalViews}
                            data={listingViewsData}
                            color="#208C82"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ComparativeAnalyticsCard
                            title="Earnings"
                            currentValue={totalEarnings}
                            previousValue={previousTotalEarnings}
                            data={earningsData}
                            color="#8B5CF6"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                        <AnalyticsCard
                            title="Property Types"
                            data={propertyTypeData}
                            type="pie"
                            description="Your listed properties by type"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <AnalyticsCard
                            title="Survey Status"
                            data={surveyStatusData}
                            type="bar"
                            color="#F59E0B"
                            description="Status of your property surveys"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                {/* Custom Date Range Modal */}
                <Modal open={showCustomDateModal} onClose={() => setShowCustomDateModal(false)}>
                    <ModalHeader>
                        <ModalTitle>Select Custom Date Range</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Start Date</label>
                            <Input
                                type="date"
                                value={customStartDate}
                                onChange={(e) => setCustomStartDate(e.target.value)}
                                max={customEndDate || undefined}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">End Date</label>
                            <Input
                                type="date"
                                value={customEndDate}
                                onChange={(e) => setCustomEndDate(e.target.value)}
                                min={customStartDate || undefined}
                                max={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                        {customStartDate && customEndDate && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-sm text-gray-600">
                                    Selected: <span className="font-medium">{customStartDate}</span> to <span className="font-medium">{customEndDate}</span>
                                </p>
                            </div>
                        )}
                    </ModalContent>
                    <ModalFooter>
                        <Button variant="ghost" onClick={() => setShowCustomDateModal(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleCustomDateRange}>
                            Apply Range
                        </Button>
                    </ModalFooter>
                </Modal>

                {/* Export Options Modal */}
                <Modal open={showExportModal} onClose={() => setShowExportModal(false)}>
                    <ModalHeader>
                        <ModalTitle>Export Analytics</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <p className="text-sm text-gray-600">Choose your preferred export format:</p>
                        <div className="space-y-3">
                            <Card
                                className="cursor-pointer hover:border-primary transition-colors"
                                onClick={() => handleExport('csv')}
                            >
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <FileSpreadsheet className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Export as CSV</h4>
                                        <p className="text-sm text-gray-600">Spreadsheet format, compatible with Excel</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card
                                className="cursor-pointer hover:border-primary transition-colors"
                                onClick={() => handleExport('pdf')}
                            >
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className="p-3 bg-red-100 rounded-lg">
                                        <FileText className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Export as PDF</h4>
                                        <p className="text-sm text-gray-600">Print-ready document format</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </ModalContent>
                    <ModalFooter>
                        <Button variant="ghost" onClick={() => setShowExportModal(false)}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </Modal>

                {/* Filter Modal */}
                <Modal open={showFilterModal} onClose={() => setShowFilterModal(false)}>
                    <ModalHeader>
                        <ModalTitle>Filter Analytics</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Property Type</label>
                            <div className="space-y-2">
                                {['all', 'Residential', 'Commercial', 'Agricultural', 'Industrial'].map((type) => (
                                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="propertyType"
                                            value={type}
                                            checked={selectedFilters.propertyType === type}
                                            onChange={() => setSelectedFilters({ ...selectedFilters, propertyType: type })}
                                            className="text-primary focus:ring-primary"
                                        />
                                        <span className="text-sm capitalize">{type}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Listing Status</label>
                            <div className="space-y-2">
                                {['all', 'active', 'pending', 'sold'].map((status) => (
                                    <label key={status} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="listingStatus"
                                            value={status}
                                            checked={selectedFilters.listingStatus === status}
                                            onChange={() => setSelectedFilters({ ...selectedFilters, listingStatus: status })}
                                            className="text-primary focus:ring-primary"
                                        />
                                        <span className="text-sm capitalize">{status}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </ModalContent>
                    <ModalFooter>
                        <Button variant="ghost" onClick={() => setShowFilterModal(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleApplyFilters}>
                            Apply Filters
                        </Button>
                    </ModalFooter>
                </Modal>
            </div>
        </DashboardLayout>
    )
}