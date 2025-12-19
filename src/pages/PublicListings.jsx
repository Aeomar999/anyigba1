import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import PropertyCard from '../components/landing/PropertyCard'
import LandCard from '../components/landing/LandCard'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Search, Filter } from 'lucide-react'

export default function PublicListings() {
    const location = useLocation()

    const [searchTerm, setSearchTerm] = useState('')
    const [filterType, setFilterType] = useState('all') // 'all', 'property', 'land'

    useEffect(() => {
        if (location.pathname.includes('/lands')) {
            setFilterType('land')
        } else if (location.pathname.includes('/properties')) {
            setFilterType('property') // or 'all' if properties includes lands
        }
    }, [location])

    // Mock Data (Combined from LandingPage)
    const properties = [
        {
            id: 1,
            type: 'property',
            title: 'Luxury Villa in East Legon',
            location: 'East Legon, Accra',
            price: 'GH₵ 4,500,000',
            beds: 5,
            baths: 6,
            sqft: 4500,
            status: 'For Sale',
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            type: 'property',
            title: 'Modern Apartment in Cantonments',
            location: 'Cantonments, Accra',
            price: 'GH₵ 2,800,000',
            beds: 3,
            baths: 3,
            sqft: 2100,
            status: 'For Sale',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 3,
            type: 'property',
            title: 'Executive House in Airport Hills',
            location: 'Airport Hills, Accra',
            price: 'GH₵ 6,200,000',
            beds: 6,
            baths: 7,
            sqft: 5500,
            status: 'For Sale',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 4,
            type: 'land',
            title: 'Prime Residential Land',
            location: 'Oyarifa, Accra',
            price: 'GH₵ 150,000',
            size: '70 x 100 ft',
            zoning: 'R2',
            terrain: 'Flat',
            documents: true,
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 5,
            type: 'land',
            title: 'Commercial Plot',
            location: 'Tema Comm. 25',
            price: 'GH₵ 450,000',
            size: '100 x 100 ft',
            zoning: 'C1',
            terrain: 'Level',
            documents: true,
            image: 'https://images.unsplash.com/photo-1626006096536-15ec1c9b70ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 6,
            type: 'land',
            title: 'Serviced Plot',
            location: 'Prampram',
            price: 'GH₵ 80,000',
            size: '70 x 100 ft',
            zoning: 'R1',
            terrain: 'Flat',
            documents: true,
            image: 'https://images.unsplash.com/photo-1629016943332-8bf8bc05e799?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 7,
            type: 'land',
            title: 'Beachfront Land',
            location: 'Ada Foah',
            price: 'GH₵ 250,000',
            size: '100 x 100 ft',
            zoning: 'T1',
            terrain: 'Sandy',
            documents: true,
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ]

    const filteredItems = properties.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.location.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesType = filterType === 'all' || item.type === filterType || (filterType === 'property' && item.type === 'property')
        return matchesSearch && matchesType
    })

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-secondary">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">
                            {filterType === 'land' ? 'Land Listings' : 'All Properties'}
                        </h1>
                        <p className="text-gray-600 mt-1">
                            {filteredItems.length} results found
                        </p>
                    </div>

                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                                type="text"
                                placeholder="Search location or title..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 bg-white"
                            />
                        </div>
                        <Button variant="outline" className="flex items-center gap-2 bg-white">
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.map((item, index) => (
                        item.type === 'land' ? (
                            <LandCard key={item.id} land={item} index={index} />
                        ) : (
                            <PropertyCard key={item.id} property={item} index={index} />
                        )
                    ))}
                </div>

                {filteredItems.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
                        <Button
                            variant="link"
                            onClick={() => { setSearchTerm(''); setFilterType('all') }}
                            className="mt-2 text-primary"
                        >
                            Clear filters
                        </Button>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    )
}
