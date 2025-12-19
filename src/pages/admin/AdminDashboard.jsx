import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { CompactStatusBadge } from '../../components/ui/CompactStatusBadge'
import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import ComparativeAnalyticsCard from '../../components/dashboard/ComparativeAnalyticsCard'
import StatCard from '../../components/dashboard/StatCard'
import {
    Users,
    MapPin,
    ClipboardList,
    DollarSign,
    TrendingUp,
    Eye,
    BarChart3,
    ShoppingCart,
    Check,
    X,
    MoreHorizontal,
    Activity,
    Zap,
    FileText,
    AlertCircle
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'

export default function AdminDashboard() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [pendingActions, setPendingActions] = useState([
        { id: 1, type: 'seller', name: 'Kofi Mensah', status: 'pending', date: '2 mins ago', email: 'kofi@example.com' },
        { id: 2, type: 'listing_request', name: 'Land at East Legon', requester: 'Kwame O.', status: 'pending', date: '30 mins ago' },
        { id: 3, type: 'surveyor', name: 'Samuel Kusi', status: 'pending', date: '1 hour ago', email: 'samuel@example.com' },
        { id: 4, type: 'seller', name: 'Ama Osei', status: 'pending', date: '3 hours ago', email: 'ama@example.com' },
    ])

    // Redirect to login if user is not authenticated
    useEffect(() => {
        if (!user) {
            navigate('/login')
        }
    }, [user, navigate])

    // Enhanced stats with more KPIs
    const stats = [
        { label: 'Total Users', value: '245', icon: Users, change: '+12%', trend: 'up', color: '#208C82' },
        { label: 'Pending Approvals', value: pendingActions.length.toString(), icon: FileText, change: '-5%', trend: 'down', color: '#F59E0B' },
        { label: 'Land Listings', value: '87', icon: MapPin, change: '+8%', trend: 'up', color: '#06B6D4' },
        { label: 'Revenue', value: '$12,450', icon: DollarSign, change: '+15%', trend: 'up', color: '#8B5CF6' },
        { label: 'Active Sessions', value: '42', icon: Activity, change: '+3%', trend: 'up', color: '#10B981' },
        { label: 'Avg. Response Time', value: '1.2s', icon: Zap, change: '-0.3s', trend: 'down', color: '#EF4444' },
    ]

    // Additional analytics data
    const userGrowthData = [
        { name: 'Mon', value: 10 },
        { name: 'Tue', value: 25 },
        { name: 'Wed', value: 15 },
        { name: 'Thu', value: 35 },
        { name: 'Fri', value: 45 },
        { name: 'Sat', value: 60 },
        { name: 'Sun', value: 55 },
    ]

    const previousUserGrowthData = [
        { name: 'Mon', value: 8 },
        { name: 'Tue', value: 20 },
        { name: 'Wed', value: 12 },
        { name: 'Thu', value: 30 },
        { name: 'Fri', value: 40 },
        { name: 'Sat', value: 50 },
        { name: 'Sun', value: 45 },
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

    const surveyCompletionData = [
        { name: 'Mon', value: 5 },
        { name: 'Tue', value: 8 },
        { name: 'Wed', value: 6 },
        { name: 'Thu', value: 12 },
        { name: 'Fri', value: 9 },
        { name: 'Sat', value: 7 },
        { name: 'Sun', value: 11 },
    ]

    const previousSurveyCompletionData = [
        { name: 'Mon', value: 4 },
        { name: 'Tue', value: 6 },
        { name: 'Wed', value: 5 },
        { name: 'Thu', value: 10 },
        { name: 'Fri', value: 7 },
        { name: 'Sat', value: 6 },
        { name: 'Sun', value: 9 },
    ]

    const systemPerformanceData = [
        { name: 'CPU', value: 45 },
        { name: 'Memory', value: 65 },
        { name: 'Disk', value: 30 },
        { name: 'Network', value: 75 },
    ]

    // New data for user engagement
    const userEngagementData = [
        { name: 'Login', value: 180 },
        { name: 'Views', value: 320 },
        { name: 'Interactions', value: 145 },
        { name: 'Shares', value: 28 },
    ]

    const previousUserEngagementData = [
        { name: 'Login', value: 150 },
        { name: 'Views', value: 280 },
        { name: 'Interactions', value: 120 },
        { name: 'Shares', value: 22 },
    ]

    // New data for transaction metrics
    const transactionData = [
        { name: 'Completed', value: 42 },
        { name: 'Pending', value: 8 },
        { name: 'Failed', value: 3 },
    ]

    // New data for geographic distribution
    const geographicData = [
        { name: 'Greater Accra', value: 45 },
        { name: 'Ashanti', value: 32 },
        { name: 'Western', value: 28 },
        { name: 'Eastern', value: 22 },
        { name: 'Central', value: 18 },
    ]

    // New data for platform usage
    const platformData = [
        { name: 'Web', value: 180 },
        { name: 'Mobile iOS', value: 45 },
        { name: 'Mobile Android', value: 62 },
        { name: 'Tablet', value: 18 },
    ]

    const recentSurveys = [
        { id: 'LND-001', assignedTo: 'Samuel K.', status: 'in-progress', dueDate: 'Nov 28', property: 'Land at Accra CBD' },
        { id: 'LND-002', assignedTo: 'Ama A.', status: 'pending', dueDate: 'Nov 29', property: 'Kumasi Plot' },
        { id: 'LND-003', assignedTo: 'Kwami L.', status: 'completed', dueDate: 'Nov 27', property: 'Tema Commercial Land' },
    ]

    // Event Handlers
    const handleApproveUser = (actionId, userName, userType) => {
        // Remove the approved user from pending actions
        setPendingActions(prev => prev.filter(action => action.id !== actionId))
        // In a real app, we would make an API call here
        alert(`✓ ${userName} has been approved as a ${userType}!`)
    }

    const handleRejectUser = (actionId, userName, userType) => {
        // Remove the rejected user from pending actions
        setPendingActions(prev => prev.filter(action => action.id !== actionId))
        alert(`✗ ${userName} has been rejected as a ${userType}!`)
    }

    const handleAssignSurveyor = (actionId, propertyName) => {
        setPendingActions(prev => prev.filter(action => action.id !== actionId))
        alert(`✓ Surveyor assigned to ${propertyName}. Task created.`)
    }

    const handleViewAllActions = () => {
        navigate('/admin/notifications')
    }

    const handleViewSurveyDetails = () => {
        navigate('/admin/tasks')
    }

    const handleReassignSurvey = () => {
        navigate('/admin/tasks')
    }

    const handleQuickAction = (action) => {
        switch (action) {
            case 'generate-report':
                navigate('/admin/reports')
                break
            case 'export-data':
                navigate('/admin/analytics')
                break
            case 'view-all-surveys':
                navigate('/admin/tasks')
                break
            default:
                console.log(`Quick action: ${action}`)
        }
    }

    const handleDrillDown = () => {
        navigate('/admin/analytics')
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

    // Card stacking effect for stats
    const statCardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    }

    // Card stacking effect for analytics
    const analyticsCardVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    }

    // Card stacking effect for pending actions
    const pendingActionsCardVariants = {
        hidden: { opacity: 0, x: 30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    }

    // Card stacking effect for survey activity
    const surveyActivityCardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    }

    return (
        <DashboardLayout role="admin">
            <div className="space-y-8">
                {/* Header with Quick Actions */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Dashboard Overview</h1>
                        <p className="text-gray-600 mt-1">Welcome back, Admin</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleQuickAction('generate-report')}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Generate Report
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuickAction('export-data')}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Export Data
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            variants={statCardVariants}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        >
                            <StatCard
                                label={stat.label}
                                value={stat.value}
                                icon={stat.icon}
                                trend={stat.trend}
                                trendValue={stat.change}
                                color={stat.color}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Analytics Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* User Growth Chart with Comparative Analytics */}
                    <motion.div variants={analyticsCardVariants}>
                        <ComparativeAnalyticsCard
                            title="User Growth"
                            currentValue={userGrowthData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousUserGrowthData.reduce((sum, item) => sum + item.value, 0)}
                            data={userGrowthData}
                            color="#208C82"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    {/* Revenue Chart with Comparative Analytics */}
                    <motion.div variants={analyticsCardVariants}>
                        <ComparativeAnalyticsCard
                            title="Monthly Revenue"
                            currentValue={revenueData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousRevenueData.reduce((sum, item) => sum + item.value, 0)}
                            data={revenueData}
                            color="#8B5CF6"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                {/* Additional Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Survey Completion Rate with Comparative Analytics */}
                    <motion.div variants={analyticsCardVariants}>
                        <ComparativeAnalyticsCard
                            title="Survey Completion"
                            currentValue={surveyCompletionData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousSurveyCompletionData.reduce((sum, item) => sum + item.value, 0)}
                            data={surveyCompletionData}
                            color="#10B981"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    {/* User Engagement Metrics */}
                    <motion.div variants={analyticsCardVariants}>
                        <ComparativeAnalyticsCard
                            title="User Engagement"
                            currentValue={userEngagementData.reduce((sum, item) => sum + item.value, 0)}
                            previousValue={previousUserEngagementData.reduce((sum, item) => sum + item.value, 0)}
                            data={userEngagementData}
                            color="#F59E0B"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    {/* System Performance */}
                    <motion.div variants={analyticsCardVariants}>
                        <AnalyticsCard
                            title="System Performance"
                            data={systemPerformanceData}
                            type="bar"
                            color="#EF4444"
                            description="Resource utilization metrics"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                {/* Distribution and Transaction Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* User Distribution Chart */}
                    <motion.div variants={analyticsCardVariants}>
                        <AnalyticsCard
                            title="User Distribution"
                            data={userDistributionData}
                            type="pie"
                            description="Breakdown by user roles"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    {/* Geographic Distribution */}
                    <motion.div variants={analyticsCardVariants}>
                        <AnalyticsCard
                            title="Geographic Distribution"
                            data={geographicData}
                            type="bar"
                            color="#06B6D4"
                            description="Users by region"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                {/* Platform and Transaction Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Platform Usage */}
                    <motion.div variants={analyticsCardVariants}>
                        <AnalyticsCard
                            title="Platform Usage"
                            data={platformData}
                            type="line"
                            color="#8B5CF6"
                            description="Access by device type"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>

                    {/* Transaction Metrics */}
                    <motion.div variants={analyticsCardVariants}>
                        <AnalyticsCard
                            title="Transaction Status"
                            data={transactionData}
                            type="pie"
                            color="#10B981"
                            description="Payment processing outcomes"
                            onDrillDown={handleDrillDown}
                        />
                    </motion.div>
                </div>

                {/* Pending Actions and Recent Surveys */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Pending Actions */}
                    <motion.div variants={pendingActionsCardVariants}>
                        <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg font-bold flex items-center gap-2 text-secondary">
                                    <AlertCircle className="h-5 w-5 text-amber-500" />
                                    Pending Actions
                                </CardTitle>
                                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                                    {pendingActions.length} New
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {pendingActions.map((action) => (
                                    <motion.div
                                        key={action.id}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-100"
                                        whileHover={{
                                            scale: 1.02,
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <div>
                                            {action.type === 'listing_request' ? (
                                                <>
                                                    <p className="font-bold text-sm text-secondary">Listing Request</p>
                                                    <p className="text-xs text-gray-500 mt-1">{action.name} • from {action.requester}</p>
                                                </>
                                            ) : (
                                                <>
                                                    <p className="font-bold text-sm text-secondary">{action.type === 'seller' ? 'Seller' : 'Surveyor'} Request</p>
                                                    <p className="text-xs text-gray-500 mt-1">{action.name} • {action.date}</p>
                                                </>
                                            )}
                                        </div>
                                        <div className="flex gap-2">
                                            {action.type === 'listing_request' ? (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-8 px-3 text-xs border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800"
                                                    onClick={() => handleAssignSurveyor(action.id, action.name)}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <ClipboardList className="h-3 w-3 mr-1" />
                                                    Assign Surveyor
                                                </Button>
                                            ) : (
                                                <>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="h-8 px-3 text-xs border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800"
                                                        onClick={() => handleApproveUser(action.id, action.name, action.type)}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        <Check className="h-3 w-3 mr-1" />
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="h-8 px-3 text-xs border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
                                                        onClick={() => handleRejectUser(action.id, action.name, action.type)}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        <X className="h-3 w-3 mr-1" />
                                                        Reject
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                                <Button
                                    variant="ghost"
                                    className="w-full text-sm text-gray-500 hover:text-primary mt-2"
                                    onClick={handleViewAllActions}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    View All Pending Actions
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Recent Surveys */}
                    <motion.div variants={surveyActivityCardVariants}>
                        <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg font-bold flex items-center gap-2 text-secondary">
                                    <TrendingUp className="h-5 w-5 text-primary" />
                                    Recent Survey Activity
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs"
                                    onClick={() => handleQuickAction('view-all-surveys')}
                                >
                                    View All
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="border rounded-md overflow-hidden">
                                    <div className="overflow-auto max-h-[500px]">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Land ID</TableHead>
                                                    <TableHead>Property</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead className="text-right">Action</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {recentSurveys.map((survey) => (
                                                    <TableRow key={survey.id}>
                                                        <TableCell className="font-medium text-primary">{survey.id}</TableCell>
                                                        <TableCell>
                                                            <div className="font-medium text-secondary">{survey.property}</div>
                                                            <div className="text-xs text-gray-400">{survey.assignedTo}</div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <CompactStatusBadge
                                                                status={survey.status}
                                                                compact={true}
                                                            />
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
                                                                    onClick={() => handleViewSurveyDetails(survey.id)}
                                                                    title="View details"
                                                                >
                                                                    <Eye className="h-4 w-4 text-gray-500" />
                                                                </Button>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
                                                                    onClick={() => handleReassignSurvey(survey.id)}
                                                                    title="Reassign survey"
                                                                >
                                                                    <MoreHorizontal className="h-4 w-4 text-gray-500" />
                                                                </Button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </DashboardLayout>
    )
}