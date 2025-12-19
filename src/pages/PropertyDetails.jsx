import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Square, ArrowLeft, CheckCircle, Calendar, User } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'

// Mock data - in a real app this would come from an API or context
const properties = [
    {
        id: 1,
        title: 'Luxury Villa in East Legon',
        location: 'East Legon, Accra',
        price: 'GH₵ 4,500,000',
        beds: 5,
        baths: 6,
        sqft: 4500,
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Experience luxury living in this stunning 5-bedroom villa located in the prestigious East Legon neighborhood. Featuring a modern design, spacious interiors, a private swimming pool, and a manicured garden, this property offers the perfect blend of comfort and elegance.',
        features: ['Swimming Pool', 'Garden', 'Security Post', 'Garage', 'Backup Generator', 'Water Reservoir', 'Air Conditioning', 'Fitted Kitchen'],
        agent: {
            name: 'Kwame Mensah',
            phone: '+233 20 123 4567',
            email: 'kwame@anyigba.com'
        },
        postedDate: '2 days ago'
    },
    {
        id: 2,
        title: 'Modern Apartment in Cantonments',
        location: 'Cantonments, Accra',
        price: 'GH₵ 2,800,000',
        beds: 3,
        baths: 3,
        sqft: 2100,
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'A sleek and modern 3-bedroom apartment in the heart of Cantonments. This unit offers breathtaking city views, high-end finishes, and access to premium amenities including a gym and rooftop lounge.',
        features: ['Gym Access', 'Rooftop Lounge', '24/7 Security', 'Underground Parking', 'Elevator', 'Smart Home System'],
        agent: {
            name: 'Sarah Osei',
            phone: '+233 24 987 6543',
            email: 'sarah@anyigba.com'
        },
        postedDate: '1 week ago'
    },
    {
        id: 3,
        title: 'Executive House in Airport Hills',
        location: 'Airport Hills, Accra',
        price: 'GH₵ 6,200,000',
        beds: 6,
        baths: 7,
        sqft: 5500,
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'This executive house in Airport Hills defines opulence. With 6 en-suite bedrooms, a home theater, and a gourmet kitchen, it is designed for those who appreciate the finer things in life.',
        features: ['Home Theater', 'Gourmet Kitchen', 'Staff Quarters', 'Swimming Pool', 'Electric Fencing', 'CCTV Surveillance'],
        agent: {
            name: 'David Boateng',
            phone: '+233 50 555 1234',
            email: 'david@anyigba.com'
        },
        postedDate: '3 days ago'
    }
]

export default function PropertyDetails() {
    const { id } = useParams()
    const navigate = useNavigate()

    const property = properties.find(p => p.id === parseInt(id))

    if (!property) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <div className="flex-grow flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Property Not Found</h2>
                        <Button onClick={() => navigate('/properties')}>Back to Properties</Button>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-secondary">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Button
                    variant="ghost"
                    className="mb-6 pl-0 hover:bg-transparent hover:text-primary"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative h-[400px] sm:h-[500px] rounded-3xl overflow-hidden shadow-xl"
                        >
                            <img
                                src={property.image}
                                alt={property.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-6 left-6">
                                <span className="px-4 py-2 bg-primary/90 text-white font-bold rounded-full backdrop-blur-sm shadow-lg">
                                    {property.status}
                                </span>
                            </div>
                        </motion.div>

                        {/* Details Section */}
                        <Card className="border-none shadow-md">
                            <CardContent className="p-8">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                                    <div>
                                        <h1 className="text-3xl font-bold text-secondary mb-2">{property.title}</h1>
                                        <div className="flex items-center text-gray-500 text-lg">
                                            <MapPin className="w-5 h-5 mr-2 text-primary" />
                                            {property.location}
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-primary">
                                        {property.price}
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-6 py-8 border-y border-gray-100 mb-8">
                                    <div className="flex flex-col items-center text-center">
                                        <Bed className="w-8 h-8 text-primary mb-2" />
                                        <span className="text-lg font-semibold text-gray-700">{property.beds} Bedrooms</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center border-l border-gray-100">
                                        <Bath className="w-8 h-8 text-primary mb-2" />
                                        <span className="text-lg font-semibold text-gray-700">{property.baths} Bathrooms</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center border-l border-gray-100">
                                        <Square className="w-8 h-8 text-primary mb-2" />
                                        <span className="text-lg font-semibold text-gray-700">{property.sqft} sqft</span>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h2 className="text-xl font-bold text-secondary mb-4">Description</h2>
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        {property.description}
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-secondary mb-4">Key Features</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {property.features.map((feature, index) => (
                                            <div key={index} className="flex items-center text-gray-600">
                                                <CheckCircle className="w-5 h-5 text-teal-500 mr-3 flex-shrink-0" />
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <Card className="border-none shadow-md sticky top-24">
                            <CardContent className="p-6">
                                <h3 className="text-xl font-bold text-secondary mb-6">Contact Agent</h3>
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                                        <User className="w-6 h-6 text-gray-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{property.agent.name}</p>
                                        <p className="text-sm text-gray-500">Property Agent</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <Button className="w-full text-lg py-6">
                                        Contact Agent
                                    </Button>
                                    <Button variant="outline" className="w-full text-lg py-6">
                                        Schedule Viewing
                                    </Button>
                                </div>
                                <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-center text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Posted {property.postedDate}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
