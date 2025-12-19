
import { ArrowLeftRight, MapPin } from 'lucide-react'
import { Button } from '../ui/Button'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../ui/Modal'
import { Badge } from '../ui/Badge'

export default function PropertyComparison({ properties, isOpen, onClose }) {
    if (!isOpen || properties.length === 0) return null

    return (
        <Modal open={isOpen} onClose={onClose} size="5xl">
            <ModalHeader>
                <ModalTitle className="flex items-center gap-2">
                    <ArrowLeftRight className="w-5 h-5 text-primary" />
                    Property Comparison
                </ModalTitle>
            </ModalHeader>
            <ModalContent className="p-0 overflow-auto">
                <div className="min-w-[800px]">
                    <div className="grid grid-cols-[150px_repeat(auto-fit,minmax(200px,1fr))] divide-x divide-gray-200">
                        {/* Header Row */}
                        <div className="p-4 bg-gray-50 font-semibold text-gray-700 sticky left-0">Property</div>
                        {properties.map(p => (
                            <div key={p.id} className="p-4 bg-gray-50">
                                <div className="w-full h-32 bg-gray-200 rounded-lg mb-2 flex items-center justify-center text-4xl">
                                    {p.image}
                                </div>
                                <h3 className="font-bold text-sm text-center">{p.name}</h3>
                            </div>
                        ))}

                        {/* Price Row */}
                        <div className="p-4 font-semibold text-gray-600 sticky left-0 bg-white">Price</div>
                        {properties.map(p => (
                            <div key={p.id} className="p-4 text-center font-bold text-secondary text-lg border-t border-gray-100">
                                {p.price}
                            </div>
                        ))}

                        {/* Location Row */}
                        <div className="p-4 font-semibold text-gray-600 sticky left-0 bg-white">Location</div>
                        {properties.map(p => (
                            <div key={p.id} className="p-4 text-center text-sm text-gray-600 border-t border-gray-100 flex items-center justify-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {p.location}
                            </div>
                        ))}

                        {/* Size Row */}
                        <div className="p-4 font-semibold text-gray-600 sticky left-0 bg-white">Size</div>
                        {properties.map(p => (
                            <div key={p.id} className="p-4 text-center text-sm border-t border-gray-100">
                                {p.size}
                            </div>
                        ))}

                        {/* Status Row */}
                        <div className="p-4 font-semibold text-gray-600 sticky left-0 bg-white">Status</div>
                        {properties.map(p => (
                            <div key={p.id} className="p-4 text-center border-t border-gray-100">
                                <Badge variant={p.status === 'verified' ? 'success' : 'default'} className="mx-auto">
                                    {p.status}
                                </Badge>
                            </div>
                        ))}

                        {/* Features Row */}
                        <div className="p-4 font-semibold text-gray-600 sticky left-0 bg-white">Key Features</div>
                        {properties.map(p => (
                            <div key={p.id} className="p-4 text-center text-sm border-t border-gray-100">
                                <div className="flex flex-wrap gap-1 justify-center">
                                    {p.features && p.features.slice(0, 3).map((f, i) => (
                                        <span key={i} className="inline-block px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ModalContent>
            <ModalFooter>
                <div className="flex justify-between w-full">
                    <p className="text-sm text-gray-500 self-center">Comparing {properties.length} properties</p>
                    <Button onClick={onClose}>Close Comparison</Button>
                </div>
            </ModalFooter>
        </Modal>
    )
}
