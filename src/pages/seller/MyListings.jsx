import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Select'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../components/ui/Table'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import { Textarea } from '../../components/ui/Textarea'
import {
    MapPin,
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    Filter,
    X,
    Download,
    Trees,
    Home,
    CheckSquare,
    Square,
    ArrowUpDown,
    ChevronRight
} from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'

export default function MyListings() {
    const navigate = useNavigate()
    // location unused
    const [searchTerm, setSearchTerm] = useState('')
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
    const [showRequestModal, setShowRequestModal] = useState(false)
    const [showFilterModal, setShowFilterModal] = useState(false)
    const [selectedListings, setSelectedListings] = useState([])
    const [newListingRequest, setNewListingRequest] = useState({ name: '', size: '', location: '', price: '', description: '', type: 'land' })

    // Filter state
    const [filters, setFilters] = useState({
        type: 'all',
        status: 'all',
        priceMin: '',
        priceMax: '',
        location: 'all'
    })

    // Mock data for seller's land listings with type field
    const [lands, setLands] = useState([
        { id: 1, title: 'Commercial Land in Accra CBD', location: 'Accra', size: '2,500 sqm', price: 150000, status: 'active', listedDate: '2023-06-01', type: 'land' },
        { id: 2, title: 'Residential Plot in Kumasi', location: 'Kumasi', size: '800 sqm', price: 45000, status: 'pending', listedDate: '2023-06-05', type: 'land' },
        { id: 3, title: 'Agricultural Land in Tamale', location: 'Tamale', size: '10,000 sqm', price: 80000, status: 'sold', listedDate: '2023-05-20', type: 'land' },
        { id: 4, title: 'Modern 3BR House in Accra', location: 'Accra', size: '3 bedrooms', price: 250000, status: 'active', listedDate: '2023-06-10', type: 'property' },
        { id: 5, title: 'Luxury Apartment in Kumasi', location: 'Kumasi', size: '2 bedrooms', price: 120000, status: 'active', listedDate: '2023-06-12', type: 'property' },
    ])

    // Apply filters
    const filteredLands = useMemo(() => {
        return lands.filter(land => {
            // Search filter
            const matchesSearch = land.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                land.location.toLowerCase().includes(searchTerm.toLowerCase())

            // Type filter
            const matchesType = filters.type === 'all' || land.type === filters.type

            // Status filter
            const matchesStatus = filters.status === 'all' || land.status === filters.status

            // Price filter
            const matchesPrice = (
                (filters.priceMin === '' || land.price >= Number(filters.priceMin)) &&
                (filters.priceMax === '' || land.price <= Number(filters.priceMax))
            )

            // Location filter
            const matchesLocation = filters.location === 'all' || land.location === filters.location

            return matchesSearch && matchesType && matchesStatus && matchesPrice && matchesLocation
        })
    }, [lands, searchTerm, filters])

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

    // Get unique locations
    const locations = Array.from(new Set(lands.map(l => l.location)))

    // Count filters
    const activeFilterCount = Object.values(filters).filter(v => v !== 'all' && v !== '').length

    const handleSort = (key) => {
        let direction = 'asc'
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ key, direction })
    }

    const handleRequestListing = () => {
        setShowRequestModal(true)
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setNewListingRequest(prev => ({ ...prev, [name]: value }))
    }

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }))
    }

    const handleClearFilters = () => {
        setFilters({
            type: 'all',
            status: 'all',
            priceMin: '',
            priceMax: '',
            location: 'all'
        })
    }

    const handleSubmitRequest = () => {
        if (newListingRequest.name && newListingRequest.size && newListingRequest.price && newListingRequest.location) {
            const newLand = {
                id: lands.length + 1,
                title: newListingRequest.name,
                location: newListingRequest.location,
                size: newListingRequest.size,
                price: Number(newListingRequest.price),
                status: 'pending', // Pending admin approval
                listedDate: new Date().toISOString().split('T')[0],
                type: newListingRequest.type
            }
            setLands([...lands, newLand])
            setNewListingRequest({ name: '', size: '', location: '', price: '', description: '', type: 'land' })
            setShowRequestModal(false)
            alert('Listing request submitted successfully!')
        } else {
            alert('Please fill in all required fields')
        }
    }

    const handleEditListing = (landId) => {
        navigate(`/seller/listings/edit/${landId}`)
    }

    const handleDeleteListing = (landId) => {
        if (window.confirm('Are you sure you want to delete this listing?')) {
            setLands(prev => prev.filter(l => l.id !== landId))
            setSelectedListings(selectedListings.filter(id => id !== landId))
            alert(`Listing ${landId} deleted`)
        }
    }

    const handleViewListing = (landId) => {
        navigate(`/seller/listings/${landId}`)
    }

    const handleToggleSelection = (id) => {
        setSelectedListings(prev =>
            prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
        )
    }

    const handleSelectAll = () => {
        if (selectedListings.length === sortedLands.length) {
            setSelectedListings([])
        } else {
            setSelectedListings(sortedLands.map(l => l.id))
        }
    }

    const handleBulkDelete = () => {
        if (window.confirm(`Delete ${selectedListings.length} listings?`)) {
            setLands(lands.filter(l => !selectedListings.includes(l.id)))
            setSelectedListings([])
        }
    }

    const handleBulkStatusUpdate = (newStatus) => {
        setLands(lands.map(l =>
            selectedListings.includes(l.id) ? { ...l, status: newStatus } : l
        ))
        setSelectedListings([])
    }

    const handleExport = () => {
        const csvData = sortedLands.map(l => ({
            Title: l.title,
            Location: l.location,
            Size: l.size,
            Price: `$${l.price.toLocaleString()}`,
            Status: l.status,
            Type: l.type,
            'Listed Date': l.listedDate
        }))

        const headers = Object.keys(csvData[0])
        const csvContent = [
            headers.join(','),
            ...csvData.map(row => headers.map(h => row[h]).join(','))
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `listings_${Date.now()}.csv`
        link.click()
    }

    return (
        <DashboardLayout role="seller">
            <div className="space-y-6">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center text-sm text-gray-500">
                    <Home className="h-4 w-4 mr-2 text-gray-400" />
                    <span>Seller Dashboard</span>
                    <ChevronRight className="h-4 w-4 mx-2" />
                    <span className="text-gray-900 font-medium">My Listings</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">My Listings</h1>
                        <p className="text-gray-600 mt-1">Manage your property listings</p>
                    </div>
                    <div className="flex gap-2">
                        <Button onClick={handleExport} variant="outline" className="flex items-center gap-2 h-11 px-4 py-2">
                            <Download className="h-4 w-4" />
                            Export
                        </Button>
                        <Button onClick={handleRequestListing} className="flex items-center gap-2 h-11 px-4 py-2">
                            <Plus className="h-4 w-4" />
                            Request Listing
                        </Button>
                    </div>
                </div>

                {/* Bulk Actions Bar */}
                {selectedListings.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-primary/10 border border-primary/20 rounded-lg p-4"
                    >
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <span className="text-sm font-medium text-primary">
                                {selectedListings.length} listing{selectedListings.length > 1 ? 's' : ''} selected
                            </span>
                            <div className="flex gap-2 flex-wrap">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleBulkStatusUpdate('active')}
                                >
                                    Mark Active
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleBulkStatusUpdate('pending')}
                                >
                                    Mark Pending
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-red-600 hover:text-red-700"
                                    onClick={handleBulkDelete}
                                >
                                    <Trash2 className="h-4 w-4 mr-1" />
                                    Delete
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setSelectedListings([])}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <Card>
                            <CardContent className="p-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                    <Input
                                        type="text"
                                        placeholder="Search your listings..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <Button
                            variant="outline"
                            className="flex items-center gap-2 h-11 px-4 py-2 relative"
                            onClick={() => setShowFilterModal(true)}
                        >
                            <Filter className="h-4 w-4" />
                            Filter
                            {activeFilterCount > 0 && (
                                <Badge variant="default" className="ml-2">
                                    {activeFilterCount}
                                </Badge>
                            )}
                        </Button>
                    </div>
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <MapPin className="h-5 w-5" />
                                    Your Property Listings
                                    <Badge variant="outline" className="ml-2">
                                        {filteredLands.length} of {lands.length}
                                    </Badge>
                                </CardTitle>
                                {sortedLands.length > 0 && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={handleSelectAll}
                                        className="flex items-center gap-2"
                                    >
                                        {selectedListings.length === sortedLands.length ? (
                                            <CheckSquare className="h-4 w-4" />
                                        ) : (
                                            <Square className="h-4 w-4" />
                                        )}
                                        Select All
                                    </Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-md">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[50px]">
                                                <span className="sr-only">Select</span>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('title')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Property</span>
                                                    <ArrowUpDown className="h-4 w-4" />
                                                </div>
                                            </TableHead>
                                            <TableHead onClick={() => handleSort('type')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Type</span>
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
                                            <TableHead onClick={() => handleSort('listedDate')}>
                                                <div className="flex items-center space-x-2 cursor-pointer">
                                                    <span>Listed Date</span>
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
                                        {sortedLands.length > 0 ? (
                                            sortedLands.map((land) => (
                                                <TableRow key={land.id}>
                                                    <TableCell>
                                                        <button
                                                            onClick={() => handleToggleSelection(land.id)}
                                                            className="focus:outline-none"
                                                        >
                                                            {selectedListings.includes(land.id) ? (
                                                                <CheckSquare className="h-5 w-5 text-primary" />
                                                            ) : (
                                                                <Square className="h-5 w-5 text-gray-400" />
                                                            )}
                                                        </button>
                                                    </TableCell>
                                                    <TableCell className="font-medium">
                                                        <div className="text-secondary">{land.title}</div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge
                                                            variant={land.type === 'land' ? 'verified' : 'outline'}
                                                            className="capitalize flex items-center gap-1 w-fit"
                                                        >
                                                            {land.type === 'land' ? <Trees className="h-3 w-3" /> : <Home className="h-3 w-3" />}
                                                            {land.type}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-gray-600">{land.location}</TableCell>
                                                    <TableCell className="text-gray-600">{land.size}</TableCell>
                                                    <TableCell className="font-medium text-secondary">${land.price.toLocaleString()}</TableCell>
                                                    <TableCell className="text-gray-600">{land.listedDate}</TableCell>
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
                                                                className="h-9 w-9 p-0 rounded-full focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                onClick={() => handleViewListing(land.id)}
                                                                title="View details"
                                                                aria-label="View details"
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-9 w-9 p-0 rounded-full focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                                                onClick={() => handleEditListing(land.id)}
                                                                title="Edit listing"
                                                                aria-label="Edit listing"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-9 w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
                                                                onClick={() => handleDeleteListing(land.id)}
                                                                title="Delete listing"
                                                                aria-label="Delete listing"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={9} className="py-8 px-4 text-center text-gray-500">
                                                    No listings found matching your criteria
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filter Modal */}
                <Modal open={showFilterModal} onClose={() => setShowFilterModal(false)}>
                    <ModalHeader>
                        <ModalTitle>Filter Listings</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Type</label>
                            <Select
                                value={filters.type}
                                onChange={(e) => handleFilterChange('type', e.target.value)}
                            >
                                <option value="all">All Types</option>
                                <option value="land">Land</option>
                                <option value="property">Property</option>
                            </Select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Status</label>
                            <Select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                            >
                                <option value="all">All Statuses</option>
                                <option value="active">Active</option>
                                <option value="pending">Pending</option>
                                <option value="sold">Sold</option>
                            </Select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Location</label>
                            <Select
                                value={filters.location}
                                onChange={(e) => handleFilterChange('location', e.target.value)}
                            >
                                <option value="all">All Locations</option>
                                {locations.map(loc => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Min Price</label>
                                <Input
                                    type="number"
                                    placeholder="$0"
                                    value={filters.priceMin}
                                    onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Max Price</label>
                                <Input
                                    type="number"
                                    placeholder="$1,000,000"
                                    value={filters.priceMax}
                                    onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                                />
                            </div>
                        </div>

                        {activeFilterCount > 0 && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-sm text-gray-600">
                                    {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} applied
                                </p>
                            </div>
                        )}
                    </ModalContent>
                    <ModalFooter>
                        <Button variant="ghost" onClick={handleClearFilters}>
                            Clear All
                        </Button>
                        <Button onClick={() => setShowFilterModal(false)}>
                            Apply Filters
                        </Button>
                    </ModalFooter>
                </Modal>

                {/* Request Listing Modal */}
                <Modal open={showRequestModal} onClose={() => setShowRequestModal(false)}>
                    <ModalHeader>
                        <ModalTitle>Request New Property Listing</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <div className="bg-blue-50 p-3 rounded-lg flex gap-2 text-sm text-blue-800">
                            <div className="mt-0.5">ℹ️</div>
                            <p>You are about to request a new listing. An Admin will review this and assign a Surveyor and Lawyer to validate the land data before it goes public.</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Type *</label>
                            <Select
                                name="type"
                                value={newListingRequest.type}
                                onChange={handleInputChange}
                            >
                                <option value="land">Land</option>
                                <option value="property">Property</option>
                            </Select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Property Name *</label>
                            <Input
                                name="name"
                                value={newListingRequest.name}
                                onChange={handleInputChange}
                                placeholder={`e.g., ${newListingRequest.type === 'land' ? 'Land at Accra CBD' : 'Modern 3BR House'}`}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Size *</label>
                                <Input
                                    name="size"
                                    value={newListingRequest.size}
                                    onChange={handleInputChange}
                                    placeholder={`e.g., ${newListingRequest.type === 'land' ? '2.5 acres' : '3 bedrooms'}`}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700">Price *</label>
                                <Input
                                    name="price"
                                    type="number"
                                    value={newListingRequest.price}
                                    onChange={handleInputChange}
                                    placeholder="e.g., 125000"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Location *</label>
                            <Input
                                name="location"
                                value={newListingRequest.location}
                                onChange={handleInputChange}
                                placeholder="e.g., Accra"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700">Description</label>
                            <Textarea
                                name="description"
                                value={newListingRequest.description}
                                onChange={handleInputChange}
                                placeholder="Describe your property..."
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
                            <Plus className="h-4 w-4 mr-2" />
                            Submit Request
                        </Button>
                    </ModalFooter>
                </Modal>
            </div>
        </DashboardLayout>
    )
}