import { useState, useMemo } from 'react'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import {
    MapPin,
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    Filter,
    ArrowUpDown
} from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'


const STATUS_TABS = [
    { id: 'all', label: 'All Lands' },
    { id: 'requested', label: 'Requested' },
    { id: 'drafting', label: 'Drafting' },
    { id: 'legal-review', label: 'Legal Review' },
    { id: 'active', label: 'Active' },
    { id: 'sold', label: 'Sold' }
]

const lands = [
    { id: 1, title: 'Commercial Land in Accra CBD', location: 'Accra, Ghana', size: '2,500 sqm', price: '$150,000', status: 'active', owner: 'John Doe' },
    { id: 2, title: 'Residential Plot in Kumasi', location: 'Kumasi, Ghana', size: '800 sqm', price: '$45,000', status: 'requested', owner: 'Jane Smith' },
    { id: 3, title: 'Agricultural Land in Tamale', location: 'Tamale, Ghana', size: '10,000 sqm', price: '$80,000', status: 'drafting', owner: 'Robert Johnson' },
    { id: 4, title: 'Beachfront Property in Cape Coast', location: 'Cape Coast, Ghana', size: '5,200 sqm', price: '$320,000', status: 'sold', owner: 'Emily Davis' },
    { id: 5, title: 'Industrial Land in Tema', location: 'Tema, Ghana', size: '15,000 sqm', price: '$250,000', status: 'legal-review', owner: 'Michael Wilson' },
]

export default function LandManagement() {
    const [activeTab, setActiveTab] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

    // Mock data for land listings


    const filteredLands = useMemo(() => {
        let result = lands.filter(land =>
            land.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            land.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            land.owner.toLowerCase().includes(searchTerm.toLowerCase())
        )

        if (activeTab !== 'all') {
            result = result.filter(land => land.status === activeTab)
        }

        return result
    }, [searchTerm, activeTab])

    const sortedLands = useMemo(() => {
        if (!sortConfig.key) return filteredLands

        return [...filteredLands].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1
            }
            return 0
        })
    }, [filteredLands, sortConfig])

    const handleAddLand = () => {
        console.log('Add land clicked')
        alert('This would open the add land dialog')
    }

    const handleEditLand = (landId) => {
        console.log('Edit land:', landId)
        alert(`This would open the edit dialog for land ${landId}`)
    }

    const handleDeleteLand = (landId) => {
        console.log('Delete land:', landId)
        alert(`This would delete land ${landId}`)
    }

    const handleViewLand = (landId) => {
        console.log('View land:', landId)
        alert(`This would show details for land ${landId}`)
    }

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    }

    return (
        <DashboardLayout role="admin">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Land Management</h1>
                        <p className="text-gray-600 mt-1">Manage all land listings in the system</p>
                    </div>
                    <Button onClick={handleAddLand} className="flex items-center gap-2 h-11 px-4 py-2">
                        <Plus className="h-4 w-4" />
                        Add Land Listing
                    </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <Card>
                            <CardContent className="p-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                    <Input
                                        type="text"
                                        placeholder="Search land listings..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                        aria-label="Search land listings"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <Button variant="outline" className="flex items-center gap-2 h-11 px-4 py-2">
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                    </div>
                </div>

                {/* Status Tabs */}
                <div className="flex overflow-x-auto pb-2 gap-2 border-b border-gray-100">
                    {STATUS_TABS.map((tab) => (
                        <Button
                            key={tab.id}
                            variant={activeTab === tab.id ? 'default' : 'ghost'}
                            onClick={() => setActiveTab(tab.id)}
                            className={`rounded-full px-4 text-sm whitespace-nowrap ${activeTab === tab.id
                                ? 'bg-primary text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {tab.label}
                        </Button>
                    ))}
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="h-5 w-5" />
                                All Land Listings
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-md">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[300px]" onClick={() => handleSort('title')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Property</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('location')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Location</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('size')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Size</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('price')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Price</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('owner')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Owner</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sortedLands.map((land) => (
                                            <TableRow key={land.id}>
                                                <TableCell className="font-medium">
                                                    <div className="text-secondary">{land.title}</div>
                                                </TableCell>
                                                <TableCell className="text-gray-600">{land.location}</TableCell>
                                                <TableCell className="text-gray-600">{land.size}</TableCell>
                                                <TableCell className="font-medium text-secondary">{land.price}</TableCell>
                                                <TableCell className="text-gray-600">{land.owner}</TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={getStatusVariant(land.status)}
                                                        className="capitalize"
                                                    >
                                                        {land.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0"
                                                            onClick={() => handleViewLand(land.id)}
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0"
                                                            onClick={() => handleEditLand(land.id)}
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                            onClick={() => handleDeleteLand(land.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                {sortedLands.length === 0 && (
                                    <div className="text-center py-8 text-gray-500">
                                        No land listings found matching your search criteria.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    )
}