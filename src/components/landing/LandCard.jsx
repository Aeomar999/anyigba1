import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Ruler, FileCheck, TreePine, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'

export default function LandCard({ land, index }) {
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
            <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full w-full bg-white">
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={land.image}
                        alt={land.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-3 text-white">
                        <span className="px-3 py-1.5 bg-teal-600/95 text-white text-xs font-bold rounded-full backdrop-blur-sm mb-2 inline-block shadow-sm">
                            {land.type}
                        </span>
                        <h3 className="text-lg font-bold truncate" title={land.title}>{land.title}</h3>
                        <div className="flex items-center text-gray-200 text-sm mt-1">
                            <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                            <span className="truncate">{land.location}</span>
                        </div>
                    </div>
                </div>

                <CardContent className="p-5 flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-5">
                        <div>
                            <p className="text-sm text-gray-600">Price</p>
                            <p className="text-lg font-bold text-teal-700">{land.price}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">Size</p>
                            <p className="text-base font-semibold text-gray-800">{land.size}</p>
                        </div>
                    </div>

                    <div className="space-y-3 flex-grow flex flex-col justify-end">
                        <div className="flex items-center text-sm text-gray-700">
                            <FileCheck className="w-4 h-4 text-teal-600 mr-3 flex-shrink-0" />
                            <span>{land.documents ? 'Documents Verified' : 'Pending Verification'}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-700">
                            <Ruler className="w-4 h-4 text-teal-600 mr-3 flex-shrink-0" />
                            <span>{land.zoning} Zoning</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-700">
                            <TreePine className="w-4 h-4 text-teal-600 mr-3 flex-shrink-0" />
                            <span>{land.terrain} Terrain</span>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="p-5 pt-0">
                    <Button
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-base font-medium rounded-lg transition-all duration-300 flex justify-between items-center focus:ring-2 focus:ring-teal-300 focus:ring-offset-2"
                        onClick={() => navigate(`/lands/${land.id}`)}
                    >
                        View Land Details
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    )
}