import { useState } from 'react'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import { FileText, Shield, CheckCircle, Search, Filter } from 'lucide-react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'

export default function LegalTasks() {
    const [tasks, setTasks] = useState([
        { id: 'LEG-001', property: 'Plot 45, East Legon', type: 'Legalization', status: 'pending', seller: 'Kofi Mensah', documents: ['Indenture', 'Site Plan'] },
        { id: 'LEG-002', property: '10 Acres, Aburi', type: 'Validation', status: 'in-progress', seller: 'Ama Osei', documents: ['Land Title Certificate'] },
        { id: 'LEG-003', property: 'Commercial Plot, Tema', type: 'Review', status: 'pending', seller: 'Kwame O.', documents: ['Lease Agreement'] },
    ])

    const [selectedTask, setSelectedTask] = useState(null)
    const [showActionModal, setShowActionModal] = useState(false)
    const [actionType, setActionType] = useState('') // 'legalize' or 'validate'
    const [comments, setComments] = useState('')

    const handleAction = (task, type) => {
        setSelectedTask(task)
        setActionType(type)
        setShowActionModal(true)
    }

    const handleSubmitAction = () => {
        if (selectedTask) {
            setTasks(prev => prev.map(t =>
                t.id === selectedTask.id ? { ...t, status: 'completed' } : t
            ))
            setShowActionModal(false)
            setComments('')
            alert(`Successfully ${actionType}d ${selectedTask.property}`)
        }
    }

    return (
        <DashboardLayout role="lawyer">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Legal Tasks</h1>
                    <p className="text-gray-500 mt-1">Manage document legalization and validation requests</p>
                </div>

                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search tasks..." className="pl-10" />
                    </div>
                    <Button variant="outline"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Assigned Tasks</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="border rounded-md overflow-hidden">
                            <div className="overflow-auto max-h-[calc(100vh-320px)]">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Task ID</TableHead>
                                            <TableHead>Property</TableHead>
                                            <TableHead>Type</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Documents</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {tasks.map((task) => (
                                            <TableRow key={task.id}>
                                                <TableCell className="font-medium text-primary">{task.id}</TableCell>
                                                <TableCell>
                                                    <div>{task.property}</div>
                                                    <div className="text-xs text-gray-400">Seller: {task.seller}</div>
                                                </TableCell>
                                                <TableCell>{task.type}</TableCell>
                                                <TableCell>
                                                    <Badge variant={task.status === 'completed' ? 'success' : task.status === 'in-progress' ? 'warning' : 'secondary'}>
                                                        {task.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-sm text-gray-600">
                                                    {task.documents.join(', ')}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    {task.status !== 'completed' && (
                                                        <div className="flex justify-end gap-2">
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() => handleAction(task, 'validate')}
                                                            >
                                                                <Shield className="h-3 w-3 mr-1" /> Validate
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                onClick={() => handleAction(task, 'legalize')}
                                                            >
                                                                <FileText className="h-3 w-3 mr-1" /> Legalize
                                                            </Button>
                                                        </div>
                                                    )}
                                                    {task.status === 'completed' && (
                                                        <Badge variant="outline" className="text-green-600 border-green-200">
                                                            <CheckCircle className="h-3 w-3 mr-1" /> Done
                                                        </Badge>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Modal open={showActionModal} onClose={() => setShowActionModal(false)}>
                    <ModalHeader>
                        <ModalTitle className="capitalize">{actionType} Document</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <p className="text-sm text-gray-600">
                            You are about to <strong>{actionType}</strong> the documents for {selectedTask?.property}.
                            This action will verify the legal standing of the property.
                        </p>
                        <div>
                            <label className="block text-sm font-medium mb-1">Legal Comments</label>
                            <Input
                                value={comments}
                                onChange={(e) => setComments(e.target.value)}
                                placeholder="Add any legal notes or observations..."
                            />
                        </div>
                    </ModalContent>
                    <ModalFooter>
                        <Button variant="ghost" onClick={() => setShowActionModal(false)}>Cancel</Button>
                        <Button onClick={handleSubmitAction} className="capitalize">{actionType}</Button>
                    </ModalFooter>
                </Modal>
            </div>
        </DashboardLayout>
    )
}
