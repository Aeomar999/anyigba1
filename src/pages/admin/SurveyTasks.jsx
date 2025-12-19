import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import {
    ClipboardList,
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    Filter,
    User,
} from 'lucide-react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'
import { getStatusVariant } from '../../utils/statusUtils'

const tasks = [
    { id: 1, landId: 'LND-001', property: 'Commercial Land in Accra CBD', surveyor: 'Samuel Kusi', status: 'in-progress', dueDate: '2023-06-15', assignedDate: '2023-06-01' },
    { id: 2, landId: 'LND-002', property: 'Residential Plot in Kumasi', surveyor: 'Ama Osei', status: 'completed', dueDate: '2023-06-10', assignedDate: '2023-05-25' },
    { id: 3, landId: 'LND-003', property: 'Agricultural Land in Tamale', surveyor: 'Kwame Asante', status: 'pending', dueDate: '2023-06-20', assignedDate: '2023-06-05' },
    { id: 4, landId: 'LND-004', property: 'Beachfront Property in Cape Coast', surveyor: 'Yaw Boateng', status: 'in-progress', dueDate: '2023-06-18', assignedDate: '2023-06-03' },
    { id: 5, landId: 'LND-005', property: 'Industrial Land in Tema', surveyor: 'Akosua Mensah', status: 'completed', dueDate: '2023-06-05', assignedDate: '2023-05-20' },
]

export default function SurveyTasks() {
    const [searchTerm, setSearchTerm] = useState('')

    // Mock data for survey tasks


    const filteredTasks = tasks.filter(task =>
        task.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.surveyor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.landId.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleAssignTask = () => {
        console.log('Assign task clicked')
        alert('This would open the assign task dialog')
    }

    const handleEditTask = (taskId) => {
        console.log('Edit task:', taskId)
        alert(`This would open the edit dialog for task ${taskId}`)
    }

    const handleDeleteTask = (taskId) => {
        console.log('Delete task:', taskId)
        alert(`This would delete task ${taskId}`)
    }

    const handleViewTask = (taskId) => {
        console.log('View task:', taskId)
        alert(`This would show details for task ${taskId}`)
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
                        <h1 className="text-3xl font-bold text-secondary">Survey Tasks</h1>
                        <p className="text-gray-600 mt-1">Manage all survey tasks in the system</p>
                    </div>
                    <Button onClick={handleAssignTask} className="flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        Assign Task
                    </Button>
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
                                        placeholder="Search survey tasks..."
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
                                All Survey Tasks
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-auto max-h-[calc(100vh-320px)] border rounded-md">

                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Land ID</TableHead>
                                            <TableHead>Property</TableHead>
                                            <TableHead>Surveyor</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Assigned Date</TableHead>
                                            <TableHead>Due Date</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredTasks.map((task) => (
                                            <TableRow key={task.id}>
                                                <TableCell className="font-medium text-primary">{task.landId}</TableCell>
                                                <TableCell className="font-medium text-secondary">{task.property}</TableCell>
                                                <TableCell className="text-gray-600">
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4 text-gray-500" />
                                                        {task.surveyor}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={getStatusVariant(task.status)}
                                                        className="capitalize"
                                                    >
                                                        {task.status.replace('-', ' ')}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-gray-600">{task.assignedDate}</TableCell>
                                                <TableCell className="text-gray-600">{task.dueDate}</TableCell>
                                                <TableCell className="text-right">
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
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0"
                                                            onClick={() => handleEditTask(task.id)}
                                                            title="Edit task"
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                            onClick={() => handleDeleteTask(task.id)}
                                                            title="Delete task"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </DashboardLayout>
    )
}