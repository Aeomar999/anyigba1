import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Ruler, FileCheck, TreePine, ArrowLeft, Calendar, User, ShieldCheck } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'

// Mock data
const lands = [
    {
        id: 1,
        title: 'Prime Residential Land',
        location: 'Oyarifa, Accra',
        price: 'GH₵ 150,000',
        size: '70 x 100 ft',
        type: 'Residential',
        zoning: 'R2',
        terrain: 'Flat',
        documents: true,
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Secure a plot in the fast-developing area of Oyarifa. This land is perfect for building your dream home. It is fully registered, litigation-free, and has access to electricity and water.',
        features: ['Registered Indenture', 'Site Plan', 'Access Roads', 'Electricity Available', 'Water Available', 'Litigation Free'],
        agent: {
            name: 'Emmanuel K.',
            phone: '+233 24 111 2222',
            email: 'emmanuel@anyigba.com'
        },
        postedDate: '5 days ago'
    },
    {
        id: 2,
        title: 'Commercial Plot',
        location: 'Tema Comm. 25',
        price: 'GH₵ 450,000',
        size: '100 x 100 ft',
        type: 'Commercial',
        zoning: 'C1',
        terrain: 'Level',
        documents: true,
        image: 'https://images.unsplash.com/photo-1626006096536-15ec1c9b70ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Strategically located commercial plot in Tema Community 25. Ideal for offices, retail centers, or warehouses. High visibility and easy access to the main highway.',
        features: ['Commercial Zoning', 'Land Title Certificate', 'Tarred Roads', 'High Traffic Area', 'Utility Connections'],
        agent: {
            name: 'Grace Addo',
            phone: '+233 27 333 4444',
            email: 'grace@anyigba.com'
        },
        postedDate: '2 weeks ago'
    },
    {
        id: 3,
        title: 'Serviced Plot',
        location: 'Prampram',
        price: 'GH₵ 80,000',
        size: '70 x 100 ft',
        type: 'Residential',
        zoning: 'R1',
        terrain: 'Flat',
        documents: true,
        image: 'https://images.unsplash.com/photo-1629016943332-8bf8bc05e799?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Affordable serviced plots in a gated community in Prampram. Enjoy a serene environment with planned infrastructure including drainage, streetlights, and recreational areas.',
        features: ['Gated Community', 'Drainage System', 'Streetlights', 'Recreational Park', 'Payment Plan Available'],
        agent: {
            name: 'Samuel Tetteh',
            phone: '+233 26 555 6666',
            email: 'samuel@anyigba.com'
        },
        postedDate: '1 day ago'
    },
    {
        id: 4,
        title: 'Beachfront Land',
        location: 'Ada Foah',
        price: 'GH₵ 250,000',
        size: '100 x 100 ft',
        type: 'Mixed Use',
        zoning: 'T1',
        terrain: 'Sandy',
        documents: true,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Breathtaking beachfront land in Ada Foah. Perfect for a resort, holiday home, or tourism investment. Direct access to the pristine beach and stunning ocean views.',
        features: ['Beach Access', 'Tourism Zoning', 'Scenic Views', 'Eco-friendly Area', 'Investment Potential'],
        agent: {
            name: 'Akosua Mensah',
            phone: '+233 55 777 8888',
            email: 'akosua@anyigba.com'
        },
        postedDate: '3 days ago'
    }
]

export default function LandDetails() {
    const { id } = useParams()
    const navigate = useNavigate()

    const land = lands.find(l => l.id === parseInt(id))

    if (!land) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <div className="flex-grow flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Land Listing Not Found</h2>
                        <Button onClick={() => navigate('/lands')}>Back to Lands</Button>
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
                    className="mb-6 pl-0 hover:bg-transparent hover:text-teal-600"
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
                                src={land.image}
                                alt={land.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <span className="px-4 py-2 bg-teal-600 text-white font-bold rounded-full shadow-lg mb-4 inline-block">
                                    {land.type}
                                </span>
                                <h1 className="text-3xl sm:text-4xl font-bold mb-2">{land.title}</h1>
                                <div className="flex items-center text-gray-200 text-lg">
                                    <MapPin className="w-5 h-5 mr-2" />
                                    {land.location}
                                </div>
                            </div>
                        </motion.div>

                        {/* Details Section */}
                        <Card className="border-none shadow-md">
                            <CardContent className="p-8">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <p className="text-gray-500 text-sm mb-1">Price</p>
                                        <div className="text-3xl font-bold text-teal-700">
                                            {land.price}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-gray-500 text-sm mb-1">Size</p>
                                        <div className="text-2xl font-bold text-gray-700">
                                            {land.size}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-6 py-8 border-y border-gray-100 mb-8">
                                    <div className="flex flex-col items-center text-center">
                                        <FileCheck className="w-8 h-8 text-teal-500 mb-2" />
                                        <span className="text-sm font-semibold text-gray-700">
                                            {land.documents ? 'Verified Docs' : 'Pending'}
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center text-center border-l border-gray-100">
                                        <Ruler className="w-8 h-8 text-teal-500 mb-2" />
                                        <span className="text-sm font-semibold text-gray-700">{land.zoning} Zoning</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center border-l border-gray-100">
                                        <TreePine className="w-8 h-8 text-teal-500 mb-2" />
                                        <span className="text-sm font-semibold text-gray-700">{land.terrain}</span>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h2 className="text-xl font-bold text-secondary mb-4">Description</h2>
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        {land.description}
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-secondary mb-4">Key Features</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {land.features.map((feature, index) => (
                                            <div key={index} className="flex items-center text-gray-600">
                                                <ShieldCheck className="w-5 h-5 text-teal-500 mr-3 flex-shrink-0" />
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
                                        <p className="font-bold text-gray-800">{land.agent.name}</p>
                                        <p className="text-sm text-gray-500">Land Agent</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <Button className="w-full text-lg py-6 bg-teal-600 hover:bg-teal-700 text-white">
                                        Contact Agent
                                    </Button>
                                    <Button variant="outline" className="w-full text-lg py-6 border-teal-600 text-teal-700 hover:bg-teal-50">
                                        Request Site Visit
                                    </Button>
                                </div>
                                <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-center text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Posted {land.postedDate}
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
