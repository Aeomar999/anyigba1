import { Heart, MapPin } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { useNavigate } from 'react-router-dom'

export default function SavedPropertiesWidget({ properties }) {
    const navigate = useNavigate()

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                    Saved Properties
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-xs" onClick={() => navigate('/buyer/saved')}>
                    View All
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {properties.slice(0, 3).map(property => (
                        <div key={property.id} className="flex gap-3 items-start group cursor-pointer" onClick={() => navigate(`/properties/${property.id}`)}>
                            <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 flex items-center justify-center text-2xl overflow-hidden relative shadow-sm">
                                {property.image}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm text-gray-900 truncate group-hover:text-primary transition-colors">{property.name}</h4>
                                <div className="flex items-center text-xs text-gray-500 mt-1">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    <span className="truncate">{property.location}</span>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="font-bold text-sm text-secondary">{property.price}</span>
                                    <Badge variant={property.type === 'land' ? 'default' : 'secondary'} className="text-[10px] h-5 px-1.5">
                                        {property.type === 'land' ? 'Land' : 'Property'}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    ))}
                    {properties.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            <Heart className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                            <p className="text-sm">No saved properties yet</p>
                            <Button variant="link" size="sm" onClick={() => navigate('/buyer/explore')}>Start Exploring</Button>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
