import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import {
    ClipboardList,
    Search,
    Plus,
    Eye,
    User,
    Calendar,
    MapPin,
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    ArrowUpDown,
    Home,
    ChevronRight
} from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'

// Mock data for survey requests
const initialRequests = [
    {
        id: 1,
        landId: 'LND-001',
        property: 'Commercial Land in Accra CBD',
        surveyor: 'Samuel Kusi',
        surveyorEmail: 'samuel.kusi@survey.gh',
        surveyType: 'Boundary Survey',
        status: 'in-progress',
        requestedDate: '2023-06-01',
        dueDate: '2023-06-15',
        notes: 'Urgent survey needed for title documentation',
        progress: 65
    },
    {
        id: 2,
        landId: 'LND-002',
        property: 'Residential Plot in Kumasi',
        surveyor: 'Ama Osei',
        surveyorEmail: 'ama.osei@survey.gh',
        surveyType: 'Topographic Survey',
        status: 'completed',
        requestedDate: '2023-05-25',
        dueDate: '2023-06-10',
        notes: 'Standard residential survey',
        progress: 100,
        completedDate: '2023-06-08'
    },
    {
        id: 3,
        landId: 'LND-003',
        property: 'Agricultural Land in Tamale',
        surveyor: 'Pending Assignment',
        surveyorEmail: null,
        surveyType: 'Site Plan',
        status: 'pending',
        requestedDate: '2023-06-05',
        dueDate: '2023-06-20',
        notes: 'Large agricultural plot requiring detailed survey',
        progress: 0
    },
]

// Available surveyors for assignment (mock)
// const availableSurveyors = [ ... ]

export default function SurveyRequests() {
    const navigate = useNavigate()
    // const location = useLocation()
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
    const [showRequestModal, setShowRequestModal] = useState(false)
    const [showDetailsModal, setShowDetailsModal] = useState(false)
    const [selectedRequest, setSelectedRequest] = useState(null)
    const [newRequest, setNewRequest] = useState({
        property: '',
        surveyType: 'Boundary Survey',
        notes: '',
        date: ''
    })

    // Mock data for survey requests
    const [requests, setRequests] = useState(initialRequests)

    const filteredRequests = useMemo(() => {
        let filtered = requests.filter(request =>
            request.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.surveyor.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.landId.toLowerCase().includes(searchTerm.toLowerCase())
        )

        if (statusFilter !== 'all') {
            filtered = filtered.filter(request => request.status === statusFilter)
        }

        return filtered
    }, [requests, searchTerm, statusFilter])

    const sortedRequests = useMemo(() => {
        if (!sortConfig.key) return filteredRequests

        return [...filteredRequests].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1
            }
            return 0
        })
    }, [filteredRequests, sortConfig])

    const handleSort = (key) => {
        let direction = 'asc'
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ key, direction })
    }

    const handleRequestSurvey = () => {
        setShowRequestModal(true)
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setNewRequest(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmitRequest = () => {
        if (newRequest.property && newRequest.date) {
            const newSurveyRequest = {
                id: requests.length + 1,
                landId: `LND-00${requests.length + 1}`,
                property: newRequest.property,
                surveyor: 'Pending Assignment',
                surveyorEmail: null,
                surveyType: newRequest.surveyType,
                status: 'pending',
                requestedDate: new Date().toISOString().split('T')[0],
                dueDate: newRequest.date,
                notes: newRequest.notes,
                progress: 0
            }
            setRequests([...requests, newSurveyRequest])
            setNewRequest({ property: '', surveyType: 'Boundary Survey', notes: '', date: '' })
            setShowRequestModal(false)
            alert('Survey request submitted successfully!')
        } else {
            alert('Please fill in all required fields (Property and Due Date)')
        }
    }

    const handleViewRequest = (request) => {
        setSelectedRequest(request)
        setShowDetailsModal(true)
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

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="h-4 w-4" />
            case 'in-progress':
                return <Clock className="h-4 w-4" />
            case 'pending':
                return <AlertCircle className="h-4 w-4" />
            default:
                return null
        }
    }

    const statusCounts = {
        all: requests.length,
        pending: requests.filter(r => r.status === 'pending').length,
        'in-progress': requests.filter(r => r.status === 'in-progress').length,
        completed: requests.filter(r => r.status === 'completed').length
    }

    return (
        <DashboardLayout role="seller">
            <div className="space-y-6">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center text-sm text-gray-500">
                    <Home className="h-4 w-4 mr-2 text-gray-400" />
                    <span>Seller Dashboard</span>
                    <ChevronRight className="h-4 w-4 mx-2" />
                    <span className="text-gray-900 font-medium">Survey Requests</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Survey Requests</h1>
                        <p className="text-gray-600 mt-1">Manage your property survey requests</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={() => navigate('/seller')}
                            className="flex items-center gap-2"
                        >
                            <ClipboardList className="h-4 w-4" />
                            Dashboard
                        </Button>
                        <Button onClick={handleRequestSurvey} className="flex items-center gap-2">
                            <Plus className="h-4 w-4" />
                            Request Survey
                        </Button>
                    </div>
                </div>

                {/* Status Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                    {['all', 'pending', 'in-progress', 'completed'].map((status) => (
                        <Button
                            key={status}
                            variant={statusFilter === status ? 'default' : 'outline'}
                            onClick={() => setStatusFilter(status)}
                            className="capitalize flex items-center gap-2"
                        >
                            {status !== 'all' && getStatusIcon(status)}
                            {status === 'all' ? 'All' : status.replace('-', ' ')}
                            <Badge variant="secondary" className="ml-1">
                                {statusCounts[status]}
                            </Badge>
                        </Button>
                    ))}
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
                                        placeholder="Search survey requests..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ClipboardList className="h-5 w-5" />
                                Your Survey Requests
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-md max-h-[calc(100vh-320px)] overflow-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead onClick={() => handleSort('landId')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Land ID</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('property')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Property</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('surveyType')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Survey Type</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('surveyor')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Surveyor</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('dueDate')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Due Date</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('status')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Status</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sortedRequests.length > 0 ? (
                                            sortedRequests.map((request) => (
                                                <TableRow key={request.id}>
                                                    <TableCell className="font-medium text-primary">{request.landId}</TableCell>
                                                    <TableCell className="font-medium text-secondary">{request.property}</TableCell>
                                                    <TableCell className="text-gray-600">{request.surveyType}</TableCell>
                                                    <TableCell className="text-gray-600">
                                                        <div className="flex items-center gap-2">
                                                            <User className="h-4 w-4 text-gray-500" />
                                                            {request.surveyor}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-gray-600">{request.dueDate}</TableCell>
                                                    <TableCell>
                                                        <Badge
                                                            variant={getStatusVariant(request.status)}
                                                            className="capitalize flex items-center gap-1 w-fit"
                                                        >
                                                            {getStatusIcon(request.status)}
                                                            {request.status.replace('-', ' ')}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 w-8 p-0"
                                                                onClick={() => handleViewRequest(request)}
                                                                title="View details"
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={7} className="h-24 text-center text-gray-500">
                                                    No survey requests found matching your search criteria
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* New Survey Request Modal */}
                <Modal open={showRequestModal} onClose={() => setShowRequestModal(false)}>
                    <ModalHeader>
                        <ModalTitle>Request New Survey</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Property *</label>
                            <Select
                                name="property"
                                value={newRequest.property}
                                onChange={handleInputChange}
                            >
                                <option value="">Select a property</option>
                                <option value="Commercial Land in Accra CBD">Commercial Land in Accra CBD</option>
                                <option value="Residential Plot in Kumasi">Residential Plot in Kumasi</option>
                                <option value="Agricultural Land in Tamale">Agricultural Land in Tamale</option>
                            </Select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Survey Type *</label>
                            <Select
                                name="surveyType"
                                value={newRequest.surveyType}
                                onChange={handleInputChange}
                            >
                                <option value="Boundary Survey">Boundary Survey</option>
                                <option value="Topographic Survey">Topographic Survey</option>
                                <option value="Site Plan">Site Plan</option>
                                <option value="Property Valuation">Property Valuation</option>
                            </Select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Requested Due Date *</label>
                            <Input
                                type="date"
                                name="date"
                                value={newRequest.date}
                                onChange={handleInputChange}
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Additional Notes</label>
                            <Textarea
                                name="notes"
                                value={newRequest.notes}
                                onChange={handleInputChange}
                                placeholder="Any specific instructions or requirements..."
                                rows={3}
                            />
                        </div>
                    </ModalContent>
                    <ModalFooter>
                        <Button
                            variant="ghost"
                            onClick={() => setShowRequestModal(false)}
                            className="h-10 px-4 py-2"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleSubmitRequest}
                            className="h-10 px-4 py-2"
                        >
                            <Calendar className="h-4 w-4 mr-2" />
                            Submit Request
                        </Button>
                    </ModalFooter>
                </Modal>

                {/* Details Modal */}
                {selectedRequest && (
                    <Modal open={showDetailsModal} onClose={() => setShowDetailsModal(false)}>
                        <ModalHeader>
                            <div className="flex items-center justify-between w-full pr-8">
                                <ModalTitle>Survey Request Details</ModalTitle>
                                <Badge variant={getStatusVariant(selectedRequest.status)} className="capitalize">
                                    {selectedRequest.status.replace('-', ' ')}
                                </Badge>
                            </div>
                        </ModalHeader>
                        <ModalContent className="space-y-6">
                            {/* Property Information */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <MapPin className="h-4 w-4" />
                                    Property Information
                                </h3>
                                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Land ID:</span>
                                        <span className="text-sm font-medium text-primary">{selectedRequest.landId}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Property:</span>
                                        <span className="text-sm font-medium">{selectedRequest.property}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Survey Type:</span>
                                        <span className="text-sm font-medium">{selectedRequest.surveyType}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Surveyor Information */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Surveyor Assignment
                                </h3>
                                <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Current Surveyor:</span>
                                        <span className="text-sm font-medium">{selectedRequest.surveyor}</span>
                                    </div>
                                    {selectedRequest.surveyorEmail && (
                                        <div className="flex justify-between">
                                            <span className="text-sm text-gray-600">Email:</span>
                                            <span className="text-sm font-medium text-primary">{selectedRequest.surveyorEmail}</span>
                                        </div>
                                    )}

                                </div>
                            </div>

                            {/* Timeline */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    Timeline
                                </h3>
                                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Requested:</span>
                                        <span className="text-sm font-medium">{selectedRequest.requestedDate}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Due Date:</span>
                                        <span className="text-sm font-medium">{selectedRequest.dueDate}</span>
                                    </div>
                                    {selectedRequest.completedDate && (
                                        <div className="flex justify-between">
                                            <span className="text-sm text-gray-600">Completed:</span>
                                            <span className="text-sm font-medium text-green-600">{selectedRequest.completedDate}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Progress */}
                            {selectedRequest.status === 'in-progress' && (
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-3">Progress</h3>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Completion</span>
                                            <span className="font-medium">{selectedRequest.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-primary h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${selectedRequest.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Notes */}
                            {selectedRequest.notes && (
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                        <FileText className="h-4 w-4" />
                                        Notes
                                    </h3>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-700">{selectedRequest.notes}</p>
                                    </div>
                                </div>
                            )}


                        </ModalContent>
                        <ModalFooter>
                            <Button onClick={() => setShowDetailsModal(false)}>
                                Close
                            </Button>
                        </ModalFooter>
                    </Modal>
                )}
            </div>
        </DashboardLayout>
    )
}