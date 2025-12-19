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
  Eye,
  Filter,
  MapPin
} from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'

export default function MyRequests() {
    const [searchTerm, setSearchTerm] = useState('')
    
    // Mock data for property requests
    const requests = [
        { id: 1, property: 'Commercial Land in Accra CBD', location: 'Accra, Ghana', status: 'approved', submittedDate: '2023-06-01', surveyDate: '2023-06-15' },
        { id: 2, property: 'Residential Plot in Kumasi', location: 'Kumasi, Ghana', status: 'in-review', submittedDate: '2023-06-05', surveyDate: '2023-06-20' },
        { id: 3, property: 'Agricultural Land in Tamale', location: 'Tamale, Ghana', status: 'rejected', submittedDate: '2023-05-20', surveyDate: null },
        { id: 4, property: 'Beachfront Property in Cape Coast', location: 'Cape Coast, Ghana', status: 'approved', submittedDate: '2023-06-10', surveyDate: '2023-06-25' },
    ]

    const filteredRequests = requests.filter(request => 
        request.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.location.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleNewRequest = () => {
        console.log('New request clicked')
        alert('This would open the new request dialog')
    }

    const handleViewRequest = (requestId) => {
        console.log('View request:', requestId)
        alert(`This would show details for request ${requestId}`)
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
        <DashboardLayout role="buyer">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">My Requests</h1>
                        <p className="text-gray-600 mt-1">Manage your property requests and surveys</p>
                    </div>
                    <Button onClick={handleNewRequest} className="flex items-center gap-2">
                        <Plus className="h-4 w-4" />
                        New Request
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
                                        placeholder="Search requests..."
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
                                Your Property Requests
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Property</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Submitted Date</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Survey Date</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredRequests.map((request) => (
                                            <motion.tr 
                                                key={request.id} 
                                                className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                                                whileHover={{ 
                                                    backgroundColor: "#f9fafb",
                                                    transition: { duration: 0.2 }
                                                }}
                                            >
                                                <td className="py-3 px-4">
                                                    <div className="font-medium text-secondary">{request.property}</div>
                                                </td>
                                                <td className="py-3 px-4 text-gray-600">
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="h-4 w-4 text-gray-500" />
                                                        {request.location}
                                                    </div>
                                                </td>
                                                <td className="py-3 px-4 text-gray-600">{request.submittedDate}</td>
                                                <td className="py-3 px-4 text-gray-600">
                                                    {request.surveyDate || 'Not scheduled'}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <Badge 
                                                        variant={getStatusVariant(request.status)}
                                                        className="capitalize"
                                                    >
                                                        {request.status.replace('-', ' ')}
                                                    </Badge>
                                                </td>
                                                <td className="py-3 px-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0"
                                                            onClick={() => handleViewRequest(request.id)}
                                                            title="View details"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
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