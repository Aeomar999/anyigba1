import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

import { CompactStatusBadge } from '../../components/ui/CompactStatusBadge'
import TableHeader from '../../components/ui/TableHeader'
import {
    ClipboardList,
    Search,
    Eye,
    Filter,
    User
} from 'lucide-react'

// Mock data for surveyor tasks
const tasks = [
    { id: 1, landId: 'LND-001', property: 'Commercial Land in Accra CBD', owner: 'John Doe', status: 'in-progress', assignedDate: '2023-06-01', dueDate: '2023-06-15' },
    { id: 2, landId: 'LND-004', property: 'Beachfront Property in Cape Coast', owner: 'Emily Davis', status: 'pending', assignedDate: '2023-06-03', dueDate: '2023-06-18' },
    { id: 3, landId: 'LND-005', property: 'Industrial Land in Tema', owner: 'Michael Wilson', status: 'completed', assignedDate: '2023-05-20', dueDate: '2023-06-05' },
]

export default function MyTasks() {
    const [searchTerm, setSearchTerm] = useState('')
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

    // Mock data for surveyor tasks


    const filteredTasks = useMemo(() => {
        return tasks.filter(task =>
            task.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.landId.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm])

    const sortedTasks = useMemo(() => {
        if (!sortConfig.key) return filteredTasks

        return [...filteredTasks].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1
            }
            return 0
        })
    }, [filteredTasks, sortConfig])

    const handleSort = (key) => {
        let direction = 'asc'
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ key, direction })
    }

    const handleViewTask = (taskId) => {
        console.log('View task:', taskId)
        alert(`This would show details for task ${taskId}`)
    }

    const handleStartTask = (taskId) => {
        console.log('Start task:', taskId)
        alert(`This would start task ${taskId}`)
    }

    const handleCompleteTask = (taskId) => {
        console.log('Complete task:', taskId)
        alert(`This would mark task ${taskId} as completed`)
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
                        <h1 className="text-3xl font-bold text-secondary">My Tasks</h1>
                        <p className="text-gray-600 mt-1">Manage your assigned survey tasks</p>
                    </div>
                </div>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="flex-1">
                        <Card>
                            <CardContent className="p-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                    <Input
                                        type="text"
                                        placeholder="Search tasks..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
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
                                <ClipboardList className="h-5 w-5" />
                                Assigned Survey Tasks
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <TableHeader
                                                label="Land ID"
                                                sortKey="landId"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Property"
                                                sortKey="property"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Owner"
                                                sortKey="owner"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Assigned Date"
                                                sortKey="assignedDate"
                                                currentSort={sortConfig}
                                                onSort={handleSort}
                                            />
                                            <TableHeader
                                                label="Due Date"
                                                sortKey="dueDate"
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
                                        {sortedTasks.length > 0 ? (
                                            sortedTasks.map((task) => (
                                                <motion.tr
                                                    key={task.id}
                                                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                                                    whileHover={{
                                                        backgroundColor: "#f9fafb",
                                                        transition: { duration: 0.2 }
                                                    }}
                                                >
                                                    <td className="py-3 px-4 font-medium text-primary">{task.landId}</td>
                                                    <td className="py-3 px-4">
                                                        <div className="font-medium text-secondary">{task.property}</div>
                                                    </td>
                                                    <td className="py-3 px-4 text-gray-600">
                                                        <div className="flex items-center gap-2">
                                                            <User className="h-4 w-4 text-gray-500" />
                                                            {task.owner}
                                                        </div>
                                                    </td>
                                                    <td className="py-3 px-4 text-gray-600">{task.assignedDate}</td>
                                                    <td className="py-3 px-4 text-gray-600">{task.dueDate}</td>
                                                    <td className="py-3 px-4">
                                                        <CompactStatusBadge
                                                            status={task.status}
                                                            compact={true}
                                                        />
                                                    </td>
                                                    <td className="py-3 px-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 w-8 p-0"
                                                                onClick={() => handleViewTask(task.id)}
                                                                title="View details"
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            {task.status === 'pending' && (
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    className="h-8 px-3 text-xs"
                                                                    onClick={() => handleStartTask(task.id)}
                                                                >
                                                                    Start
                                                                </Button>
                                                            )}
                                                            {task.status === 'in-progress' && (
                                                                <Button
                                                                    variant="primary"
                                                                    size="sm"
                                                                    className="h-8 px-3 text-xs"
                                                                    onClick={() => handleCompleteTask(task.id)}
                                                                >
                                                                    Complete
                                                                </Button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="py-8 px-4 text-center text-gray-500">
                                                    No tasks found matching your search criteria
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