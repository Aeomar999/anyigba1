import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'
import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import StatCard from '../../components/dashboard/StatCard'
import { AlertCircle, CheckCircle2, Clock, Map, Upload, Eye, FileText, Calendar, TrendingUp, Activity, ArrowUpDown } from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'

export default function SurveyorDashboard() {
    const navigate = useNavigate()
    const [tasks, setTasks] = useState([
        { id: 'TSK-089', property: 'Accra CBD', status: 'new', dueDate: 'Nov 28', type: 'Draft Land', client: 'Kofi Mensah', size: '2.5 acres' },
        { id: 'TSK-088', property: 'Kumasi Land', status: 'in-progress', dueDate: 'Nov 30', type: 'Valuation', client: 'Ama Osei', size: '1.2 acres' },
        { id: 'TSK-087', property: 'Tema Plot', status: 'completed', dueDate: 'Nov 27', type: 'Site Plan', client: 'Kwami L.', size: '3.0 acres' },
        { id: 'TSK-086', property: 'Cape Coast', status: 'completed', dueDate: 'Nov 25', type: 'Boundary Survey', client: 'Yaw Boateng', size: '4.5 acres' },
    ])
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

    const stats = [
        { label: 'New Tasks', value: tasks.filter(t => t.status === 'new').length.toString(), icon: AlertCircle, change: '+2', trend: 'up', color: '#EF4444' },
        { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length.toString(), icon: Clock, change: '-1', trend: 'down', color: '#F59E0B' },
        { label: 'Completed', value: tasks.filter(t => t.status === 'completed').length.toString(), icon: CheckCircle2, change: '+5', trend: 'up', color: '#10B981' },
    ]

    const completionData = [
        { name: 'Mon', value: 2 },
        { name: 'Tue', value: 3 },
        { name: 'Wed', value: 1 },
        { name: 'Thu', value: 4 },
        { name: 'Fri', value: 2 },
        { name: 'Sat', value: 5 },
        { name: 'Sun', value: 3 },
    ]

    const newTask = {
        property: 'Land Draft - Accra CBD',
        size: '2.5 acres',
        assignedBy: 'Admin (ANYIGBA)',
        dueDate: 'November 28, 2025',
        client: 'Kofi Mensah',
        taskId: 'TSK-089',
        type: 'Draft Land'
    }

    const sortedTasks = useMemo(() => {
        if (!sortConfig.key) return tasks

        return [...tasks].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1
            }
            return 0
        })
    }, [tasks, sortConfig])

    const handleSort = (key) => {
        let direction = 'asc'
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ key, direction })
    }

    // Event Handlers
    const handleAcceptTask = (taskId) => {
        setTasks(prev => prev.map(task =>
            task.id === taskId ? { ...task, status: 'in-progress' } : task
        ))
        // In a real app, this would be an API call
    }

    const handleDeclineTask = (taskId, propertyName) => {
        const reason = prompt(`Why are you declining the task for ${propertyName}?`)
        if (reason) {
            setTasks(prev => prev.filter(task => task.id !== taskId))
        }
    }

    const handleUpdateTask = (taskId, taskStatus) => {
        if (taskStatus === 'in-progress') {
            // Mark as completed
            if (window.confirm(`Are you sure you want to mark task ${taskId} as completed?`)) {
                setTasks(prev => prev.map(task =>
                    task.id === taskId ? { ...task, status: 'completed' } : task
                ))
            }
        } else {
            // Start task
            navigate(`/surveyor/tasks/${taskId}`)
        }
    }

    const handleViewReport = (taskId) => {
        navigate(`/surveyor/reports/${taskId}`)
    }

    const handleUploadDocuments = (taskId) => {
        navigate(`/surveyor/tasks/${taskId}/upload`)
    }

    const handleViewTaskDetails = (taskId) => {
        navigate(`/surveyor/tasks/${taskId}`)
    }

    return (
        <DashboardLayout role="surveyor">
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-secondary">Surveyor Dashboard</h1>
                    <p className="text-gray-600 mt-1">Manage your survey tasks and reports</p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                        >
                            <StatCard
                                label={stat.label}
                                value={stat.value}
                                icon={stat.icon}
                                trend={stat.trend}
                                trendValue={stat.change}
                                color={stat.color}
                            />
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* New Task Alert */}
                    <div className="lg:col-span-2">
                        <Card className="h-full border-primary/20 bg-primary/5 shadow-md">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 animate-pulse">
                                        <AlertCircle className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-bold text-lg text-secondary">New Task Assigned!</h3>
                                            <Badge className="bg-red-500 hover:bg-red-600 border-none text-white shadow-sm">Urgent</Badge>
                                        </div>
                                        <div className="bg-white rounded-xl p-5 shadow-sm border border-primary/10">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-bold text-lg text-secondary">{newTask.property}</p>
                                                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-600">
                                                        <span className="flex items-center gap-1"><Map className="h-4 w-4" /> {newTask.size}</span>
                                                        <span className="text-gray-300 hidden sm:inline">|</span>
                                                        <span>Client: {newTask.client}</span>
                                                        <span className="text-gray-300 hidden sm:inline">|</span>
                                                        <span>ID: {newTask.taskId}</span>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col sm:flex-row gap-2">
                                                    <Button
                                                        className="px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                        onClick={() => handleAcceptTask(newTask.taskId, newTask.property)}
                                                    >
                                                        Accept Task
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="px-4 py-2.5 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
                                                        onClick={() => handleDeclineTask(newTask.taskId, newTask.property)}
                                                    >
                                                        Decline
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 text-sm text-gray-500 flex items-center gap-1">
                                            <Calendar className="h-4 w-4" />
                                            <span>Due: {newTask.dueDate} | Assigned by {newTask.assignedBy}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Completion Analytics */}
                    <div>
                        <AnalyticsCard
                            title="Weekly Completion"
                            data={completionData}
                            type="bar"
                            color="#10B981"
                            description="Tasks completed this week"
                        />
                    </div>
                </div>

                {/* Recent Tasks */}
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5" />
                                Recent Tasks
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-md overflow-hidden">
                                <div className="overflow-auto max-h-[500px]">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead onClick={() => handleSort('id')}>
                                                    <div className="flex items-center space-x-2 cursor-pointer">
                                                        <span>Task ID</span>
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    </div>
                                                </TableHead>
                                                <TableHead onClick={() => handleSort('property')}>
                                                    <div className="flex items-center space-x-2 cursor-pointer">
                                                        <span>Property</span>
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    </div>
                                                </TableHead>
                                                <TableHead onClick={() => handleSort('client')}>
                                                    <div className="flex items-center space-x-2 cursor-pointer">
                                                        <span>Client</span>
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    </div>
                                                </TableHead>
                                                <TableHead onClick={() => handleSort('type')}>
                                                    <div className="flex items-center space-x-2 cursor-pointer">
                                                        <span>Type</span>
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    </div>
                                                </TableHead>
                                                <TableHead onClick={() => handleSort('status')}>
                                                    <div className="flex items-center space-x-2 cursor-pointer">
                                                        <span>Status</span>
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    </div>
                                                </TableHead>
                                                <TableHead onClick={() => handleSort('dueDate')}>
                                                    <div className="flex items-center space-x-2 cursor-pointer">
                                                        <span>Due Date</span>
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    </div>
                                                </TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {sortedTasks.map((task) => (
                                                <TableRow key={task.id}>
                                                    <TableCell className="text-sm font-medium text-primary">{task.id}</TableCell>
                                                    <TableCell className="text-sm font-medium text-secondary">{task.property}</TableCell>
                                                    <TableCell className="text-sm text-gray-600">{task.client}</TableCell>
                                                    <TableCell className="text-sm text-gray-600">{task.type}</TableCell>
                                                    <TableCell>
                                                        <Badge variant={getStatusVariant(task.status)}>
                                                            {task.status === 'new' ? 'New' :
                                                                task.status === 'in-progress' ? 'In Progress' :
                                                                    'Completed'}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-sm text-gray-600">{task.dueDate}</TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="h-9 w-9 p-0 rounded-full focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                onClick={() => handleViewTaskDetails(task.id)}
                                                                title="View details"
                                                                aria-label="View task details"
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            {task.status === 'completed' ? (
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    className="h-9 px-3 py-1.5 rounded-lg focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                    onClick={() => handleViewReport(task.id)}
                                                                >
                                                                    <FileText className="h-4 w-4 mr-1" />
                                                                    Report
                                                                </Button>
                                                            ) : task.status === 'in-progress' ? (
                                                                <>
                                                                    <Button
                                                                        size="sm"
                                                                        variant="outline"
                                                                        className="h-9 px-3 py-1.5 rounded-lg focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                        onClick={() => handleUploadDocuments(task.id)}
                                                                    >
                                                                        <Upload className="h-4 w-4 mr-1" />
                                                                        Upload
                                                                    </Button>
                                                                    <Button
                                                                        size="sm"
                                                                        className="h-9 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                        onClick={() => handleUpdateTask(task.id, task.status)}
                                                                    >
                                                                        <CheckCircle2 className="h-4 w-4 mr-1" />
                                                                        Complete
                                                                    </Button>
                                                                </>
                                                            ) : (
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    className="h-9 px-3 py-1.5 rounded-lg focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                    onClick={() => handleUpdateTask(task.id, task.status)}
                                                                >
                                                                    <TrendingUp className="h-4 w-4 mr-1" />
                                                                    Start
                                                                </Button>
                                                            )}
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
                </div>
            </div>
        </DashboardLayout >
    )
}