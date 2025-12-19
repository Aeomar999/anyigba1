import { Sparkles, MapPin, ThumbsUp } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { useNavigate } from 'react-router-dom'

export default function RecommendedProperties({ properties }) {
    const navigate = useNavigate()

    return (
        <Card className="h-full bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2 text-indigo-900">
                    <Sparkles className="w-5 h-5 text-indigo-500" />
                    Recommended for You
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {properties.slice(0, 2).map(property => (
                        <div key={property.id} className="bg-white p-3 rounded-xl shadow-sm border border-indigo-50 hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(`/properties/${property.id}`)}>
                            <div className="flex gap-3">
                                <div className="w-24 h-24 rounded-lg bg-gray-100 flex-shrink-0 flex items-center justify-center text-3xl">
                                    {property.image}
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-start justify-between">
                                            <h4 className="font-bold text-sm text-gray-900 line-clamp-1">{property.name}</h4>
                                            <Badge variant="outline" className="text-[10px] bg-indigo-50 text-indigo-700 border-indigo-200 whitespace-nowrap ml-2">
                                                {property.matchScore}% Match
                                            </Badge>
                                        </div>
                                        <div className="flex items-center text-xs text-gray-500 mt-1">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            <span className="truncate">{property.location}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1 text-[10px] text-gray-500 mb-1">
                                            <ThumbsUp className="w-3 h-3 text-indigo-400" />
                                            <span>Why: Matches your budget & location</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-indigo-700">{property.price}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    <Button variant="ghost" className="w-full text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 text-sm h-9" onClick={() => navigate('/buyer/explore')}>
                        View All Recommendations
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
