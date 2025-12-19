import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import DashboardLayout from '../../layouts/DashboardLayout'
import { ArrowLeft, Save, Trash2, Home, ChevronRight } from 'lucide-react'
import ImageUpload from '../../components/ui/ImageUpload'

export default function EditListing() {
    const { listingId } = useParams()
    const navigate = useNavigate()
    // location unused
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        type: 'land',
        location: '',
        size: '',
        price: '',
        description: '',
        features: '',
        images: []
    })

    // Mock fetch data
    useEffect(() => {
        // Simulating API call
        setFormData({
            title: 'Commercial Land in Accra CBD',
            type: 'land',
            location: 'Accra, Greater Accra',
            size: '2,500 sqm',
            price: '$150,000',
            description: 'Prime commercial land located in the heart of Accra Business District.',
            features: 'Water Access, Electricity, Tarred Road',
            images: [] // In real app, these would be URLs from backend
        })
    }, [listingId])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        // Simulate API saving
        setTimeout(() => {
            setLoading(false)
            alert('Changes saved successfully!')
            navigate('/seller/listings')
        }, 1000)
    }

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
                    <span className="text-gray-900 font-medium">Edit Listing</span>
                </div>

                <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Cancel & Back
                </Button>

                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-secondary">Edit Listing</h1>
                    <Button variant="destructive" size="sm" className="hidden sm:flex">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete Listing
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Listing Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Image Upload Section */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Property Images</label>
                                <ImageUpload
                                    images={formData.images}
                                    onChange={(files) => setFormData({ ...formData, images: files })}
                                />
                            </div>

                            {/* Listing Type Selector */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Listing Type</label>
                                <Select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleInputChange}
                                >
                                    <option value="land">Land</option>
                                    <option value="property">Property</option>
                                </Select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">{formData.type === 'land' ? 'Land' : 'Property'} Title</label>
                                    <Input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        placeholder={formData.type === 'land' ? 'e.g. Commercial Land in Accra' : 'e.g. 4 Bedroom House'}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Location</label>
                                    <Input
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Accra, Greater Accra"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">{formData.type === 'land' ? 'Size (acres/sqm)' : 'Size (bedrooms)'}</label>
                                    <Input
                                        name="size"
                                        value={formData.size}
                                        onChange={handleInputChange}
                                        placeholder={formData.type === 'land' ? 'e.g. 2 plots / 1 acre' : 'e.g. 4 bedrooms'}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Price</label>
                                    <Input
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        placeholder="e.g. GHS 150,000"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Description</label>
                                <Textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows={5}
                                    placeholder="Describe your property in detail..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Features (comma separated)</label>
                                <Input
                                    name="features"
                                    value={formData.features}
                                    onChange={handleInputChange}
                                    placeholder="e.g. Water, Electricity, Walled"
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button type="submit" disabled={loading} className="min-w-[150px]">
                                    {loading ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    )
}
