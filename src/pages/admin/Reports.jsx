import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

import { Badge } from '../../components/ui/Badge'
import TableHeader from '../../components/ui/TableHeader'
import {
    FileText,
    Download,
    Calendar,
    Filter,
    BarChart3
} from 'lucide-react'

const reports = [
    { id: 1, name: 'User Activity Report', type: 'CSV', size: '2.4 MB', generated: '2023-06-15', status: 'ready' },
    { id: 2, name: 'Financial Summary', type: 'PDF', size: '1.8 MB', generated: '2023-06-14', status: 'ready' },
    { id: 3, name: 'Property Listings Report', type: 'Excel', size: '3.2 MB', generated: '2023-06-13', status: 'ready' },
    { id: 4, name: 'Survey Performance', type: 'CSV', size: '1.1 MB', generated: '2023-06-12', status: 'ready' },
    { id: 5, name: 'Security Audit', type: 'PDF', size: '2.7 MB', generated: '2023-06-11', status: 'ready' },
]

export default function Reports() {
    const [dateRange, setDateRange] = useState('monthly')
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

    // Mock data for reports


    const sortedReports = useMemo(() => {
        if (!sortConfig.key) return reports

        return [...reports].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1
            }
            return 0
        })
    }, [sortConfig, reports])

    const handleSort = (key) => {
        let direction = 'asc'
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ key, direction })
    }

    const handleGenerateReport = () => {
        console.log('Generate report clicked')
        alert('This would generate a new report')
    }

    const handleDownloadReport = (reportId) => {
        console.log('Download report:', reportId)
        alert(`This would download report ${reportId}`)
    }

    const handleViewReport = (reportId) => {
        console.log('View report:', reportId)
        alert(`This would show details for report ${reportId}`)
    }

    const handleDateRangeChange = (range) => {
        setDateRange(range)
        console.log('Date range changed to:', range)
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
                        <h1 className="text-3xl font-bold text-secondary">Reports</h1>
                        <p className="text-gray-600 mt-1">Generate and manage system reports</p>
                    </div>
                    <Button onClick={handleGenerateReport} className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Generate Report
                    </Button>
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

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" />
                                Generated Reports
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <TableHeader
                                                label="Report Name"
                                                sortKey="name"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Type"
                                                sortKey="type"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Size"
                                                sortKey="size"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Generated"
                                                sortKey="generated"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Status"
                                                sortKey="status"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sortedReports.length > 0 ? (
                                            sortedReports.map((report) => (
                                                <motion.tr
                                                    key={report.id}
                                                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                                                    whileHover={{
                                                        backgroundColor: "#f9fafb",
                                                        transition: { duration: 0.2 }
                                                    }}
                                                >
                                                    <td className="py-3 px-4">
                                                        <div className="font-medium text-secondary">{report.name}</div>
                                                    </td>
                                                    <td className="py-3 px-4">
                                                        <Badge variant="outline" className="capitalize">
                                                            {report.type}
                                                        </Badge>
                                                    </td>
                                                    <td className="py-3 px-4 text-gray-600">{report.size}</td>
                                                    <td className="py-3 px-4 text-gray-600">{report.generated}</td>
                                                    <td className="py-3 px-4">
                                                        <Badge variant="approved" className="capitalize">
                                                            {report.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="py-3 px-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 w-8 p-0"
                                                                onClick={() => handleViewReport(report.id)}
                                                                title="View report"
                                                            >
                                                                <FileText className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 w-8 p-0"
                                                                onClick={() => handleDownloadReport(report.id)}
                                                                title="Download report"
                                                            >
                                                                <Download className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="6" className="py-8 px-4 text-center text-gray-500">
                                                    No reports found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </DashboardLayout>
    )
}