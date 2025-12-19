import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import {
    MapPin,
    Search,
    Filter,
    Heart,
    Eye
} from 'lucide-react'

export default function ExploreLands() {
    const [searchTerm, setSearchTerm] = useState('')

    // Mock data for land listings
    const lands = [
        { id: 1, title: 'Commercial Land in Accra CBD', location: 'Accra, Ghana', size: '2,500 sqm', price: '$150,000', status: 'active', featured: true },
        { id: 2, title: 'Residential Plot in Kumasi', location: 'Kumasi, Ghana', size: '800 sqm', price: '$45,000', status: 'active', featured: false },
        { id: 3, title: 'Agricultural Land in Tamale', location: 'Tamale, Ghana', size: '10,000 sqm', price: '$80,000', status: 'active', featured: true },
        { id: 4, title: 'Beachfront Property in Cape Coast', location: 'Cape Coast, Ghana', size: '5,200 sqm', price: '$320,000', status: 'active', featured: false },
        { id: 5, title: 'Industrial Land in Tema', location: 'Tema, Ghana', size: '15,000 sqm', price: '$250,000', status: 'active', featured: true },
    ]

    const filteredLands = lands.filter(land =>
        land.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        land.location.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleViewDetails = (landId) => {
        console.log('View details:', landId)
        alert(`This would show details for land ${landId}`)
    }

    const handleSaveProperty = (landId) => {
        console.log('Save property:', landId)
        alert(`This would save property ${landId} to your favorites`)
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
                        <h1 className="text-3xl font-bold text-secondary">Explore Lands</h1>
                        <p className="text-gray-600 mt-1">Discover properties that match your criteria</p>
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
                                        placeholder="Search properties..."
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
                    {filteredLands.map((land) => (
                        <motion.div
                            key={land.id}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="flex flex-col h-[380px]"
                        >
                            <Card className="h-full flex flex-col">
                                <div className="relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                        alt={land.title}
                                        className="w-full h-40 object-cover rounded-t-2xl"
                                    />
                                    {land.featured && (
                                        <Badge variant="premium" className="absolute top-3 left-3">
                                            Featured
                                        </Badge>
                                    )}
                                    <Button
                                        variant="outline"
                                        className="absolute top-3 right-3 h-11 w-11 p-0 rounded-full focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                        onClick={() => handleSaveProperty(land.id)}
                                        aria-label="Save property"
                                    >
                                        <Heart className="h-4 w-4" />
                                    </Button>
                                </div>
                                <CardContent className="p-5 flex-grow flex flex-col">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-secondary truncate" title={land.title}>{land.title}</h3>
                                        <Badge variant="approved">
                                            {land.status}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2 text-gray-600">
                                        <MapPin className="h-4 w-4 flex-shrink-0" />
                                        <span className="truncate">{land.location}</span>
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <div>
                                            <p className="text-sm text-gray-600">Size</p>
                                            <p className="font-medium text-gray-800">{land.size}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Price</p>
                                            <p className="font-bold text-secondary">{land.price}</p>
                                        </div>
                                    </div>
                                    <div className="mt-5">
                                        <Button
                                            variant="outline"
                                            className="w-full py-2.5 text-base font-medium rounded-lg focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                                            onClick={() => handleViewDetails(land.id)}
                                        >
                                            <Eye className="h-4 w-4 mr-2" />
                                            View Details
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    )
}