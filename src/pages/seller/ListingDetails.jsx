import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import DashboardLayout from '../../layouts/DashboardLayout'
import { ArrowLeft, MapPin, Ruler, DollarSign, Calendar, Eye, Activity, Home, ChevronRight } from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'

// Mock function to get listing details
const getListingDetails = (id) => {
    // In a real app, this would be an API call
    return {
        id,
        title: 'Commercial Land in Accra CBD',
        location: 'Accra, Greater Accra',
        size: '2,500 sqm',
        price: '$150,000',
        status: 'active',
        listedDate: '2023-06-01',
        description: 'Prime commercial land located in the heart of Accra Business District. Suitable for high-rise office complex or hotel. Fully registered with land title certificate available.',
        features: ['Water Access', 'Electricity', 'Tarred Road', 'Walled'],
        views: 1245,
        inquiries: 12,
        images: ['/placeholder-land-1.jpg', '/placeholder-land-2.jpg']
    }
}

export default function ListingDetails() {
    const { listingId } = useParams()
    const navigate = useNavigate()
    // location unused
    const listing = getListingDetails(listingId)

    if (!listing) return <div>Loading...</div>

    return (
        <DashboardLayout role="seller">
            <div className="space-y-6">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center text-sm text-gray-500">
                    <Home className="h-4 w-4 mr-2 text-gray-400" />
                    <span>Seller Dashboard</span>
                    <ChevronRight className="h-4 w-4 mx-2" />
                    <button
                        onClick={() => navigate('/seller/listings')}
                        className="text-gray-900 font-medium hover:underline"
                    >
                        My Listings
                    </button>
                    <ChevronRight className="h-4 w-4 mx-2" />
                    <span className="text-gray-900 font-medium">Listing Details</span>
                </div>

                <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Listings
                </Button>

                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold text-secondary">{listing.title}</h1>
                            <Badge variant={getStatusVariant(listing.status)}>{listing.status}</Badge>
                        </div>
                        <div className="flex items-center text-gray-600 gap-4">
                            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {listing.location}</span>
                            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Listed {listing.listedDate}</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => navigate(`/seller/listings/edit/${listingId}`)}>Edit Listing</Button>
                        <Button variant="destructive">Delete</Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Property Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-gray-50 rounded-lg">
                                        <p className="text-sm text-gray-500 mb-1">Price</p>
                                        <p className="text-xl font-bold text-secondary flex items-center"><DollarSign className="h-5 w-5 mr-1" /> {listing.price}</p>
                                    </div>
                                    <div className="p-4 bg-gray-50 rounded-lg">
                                        <p className="text-sm text-gray-500 mb-1">Size</p>
                                        <p className="text-xl font-bold text-secondary flex items-center"><Ruler className="h-5 w-5 mr-1" /> {listing.size}</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Description</h3>
                                    <p className="text-gray-700 leading-relaxed">{listing.description}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Features</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {listing.features.map((feature, index) => (
                                            <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                                                {feature}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar Stats */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Performance</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-3 border-b">
                                    <div className="flex items-center gap-2">
                                        <Eye className="h-5 w-5 text-blue-500" />
                                        <span>Total Views</span>
                                    </div>
                                    <span className="font-bold">{listing.views}</span>
                                </div>
                                <div className="flex items-center justify-between p-3">
                                    <div className="flex items-center gap-2">
                                        <Activity className="h-5 w-5 text-green-500" />
                                        <span>Inquiries</span>
                                    </div>
                                    <span className="font-bold">{listing.inquiries}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
