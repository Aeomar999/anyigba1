import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react'
import { Card, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'

export default function PropertyCard({ property, index }) {
    const navigate = useNavigate()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="flex flex-col h-[420px] w-full max-w-[380px] mx-auto" // Unified dimensions
        >
            <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full w-full">
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3">
                        <button 
                            className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 aria-pressed:bg-red-100"
                            aria-label="Save property to favorites"
                            role="switch"
                            aria-checked="false"
                        >
                            <Heart className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="absolute bottom-3 left-3">
                        <span className="px-3 py-1.5 bg-primary/95 text-white text-sm font-semibold rounded-full backdrop-blur-sm shadow-sm">
                            {property.status}
                        </span>
                    </div>
                </div>

                <CardContent className="p-5 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-bold text-secondary mb-1 truncate" title={property.title}>{property.title}</h3>
                            <div className="flex items-center text-gray-600 text-sm">
                                <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                                <span className="truncate">{property.location}</span>
                            </div>
                        </div>
                        <p className="text-lg font-bold text-primary ml-2 whitespace-nowrap">{property.price}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 py-3 border-t border-gray-100 flex-grow items-end">
                        <div className="flex flex-col items-center text-center">
                            <Bed className="w-5 h-5 text-gray-500 mb-1" />
                            <span className="text-sm font-medium text-gray-700">{property.beds} Beds</span>
                        </div>
                        <div className="flex flex-col items-center text-center border-l border-gray-100">
                            <Bath className="w-5 h-5 text-gray-500 mb-1" />
                            <span className="text-sm font-medium text-gray-700">{property.baths} Baths</span>
                        </div>
                        <div className="flex flex-col items-center text-center border-l border-gray-100">
                            <Square className="w-5 h-5 text-gray-500 mb-1" />
                            <span className="text-sm font-medium text-gray-700">{property.sqft} sqft</span>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="p-5 pt-0">
                    <Button
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-primary hover:text-white transition-colors py-3 text-base font-medium rounded-lg focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                        onClick={() => navigate(`/properties/${property.id}`)}
                    >
                        View Details
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    )
}