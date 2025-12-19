import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import {
    Search,
    Filter,
    MapPin,
    Eye,
    Trash2
} from 'lucide-react'

export default function SavedProperties() {
    const [searchTerm, setSearchTerm] = useState('')

    // Mock data for saved properties
    const properties = [
        { id: 1, title: 'Commercial Land in Accra CBD', location: 'Accra, Ghana', size: '2,500 sqm', price: '$150,000', savedDate: '2023-06-01', featured: true },
        { id: 2, title: 'Residential Plot in Kumasi', location: 'Kumasi, Ghana', size: '800 sqm', price: '$45,000', savedDate: '2023-06-05', featured: false },
        { id: 3, title: 'Agricultural Land in Tamale', location: 'Tamale, Ghana', size: '10,000 sqm', price: '$80,000', savedDate: '2023-05-20', featured: true },
    ]

    const filteredProperties = properties.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleViewDetails = (propertyId) => {
        console.log('View details:', propertyId)
        alert(`This would show details for property ${propertyId}`)
    }

    const handleRemoveProperty = (propertyId) => {
        console.log('Remove property:', propertyId)
        alert(`This would remove property ${propertyId} from your saved list`)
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
                        <h1 className="text-3xl font-bold text-secondary">Saved Properties</h1>
                        <p className="text-gray-600 mt-1">Your favorite properties and listings</p>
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
                                        placeholder="Search saved properties..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Button variant="outline" className="flex items-center gap-2 h-11 px-4 py-2">
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProperties.map((property) => (
                        <motion.div
                            key={property.id}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="flex flex-col h-[380px]"
                        >
                            <Card className="h-full flex flex-col">
                                <div className="relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                        alt={property.title}
                                        className="w-full h-40 object-cover rounded-t-2xl"
                                    />
                                    {property.featured && (
                                        <Badge variant="premium" className="absolute top-3 left-3">
                                            Featured
                                        </Badge>
                                    )}
                                    <Button
                                        variant="outline"
                                        className="absolute top-3 right-3 h-11 w-11 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
                                        onClick={() => handleRemoveProperty(property.id)}
                                        aria-label="Remove property"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                                <CardContent className="p-5 flex-grow flex flex-col">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-secondary truncate" title={property.title}>{property.title}</h3>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2 text-gray-600">
                                        <MapPin className="h-4 w-4 flex-shrink-0" />
                                        <span className="truncate">{property.location}</span>
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <div>
                                            <p className="text-sm text-gray-600">Size</p>
                                            <p className="font-medium text-gray-800">{property.size}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Price</p>
                                            <p className="font-bold text-secondary">{property.price}</p>
                                        </div>
                                    </div>
                                    <div className="mt-5">
                                        <Button
                                            variant="outline"
                                            className="w-full py-2.5 text-base font-medium rounded-lg focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                            onClick={() => handleViewDetails(property.id)}
                                        >
                                            <Eye className="h-4 w-4 mr-2" />
                                            View Details
                                        </Button>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-4">
                                        Saved on {property.savedDate}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    )
}