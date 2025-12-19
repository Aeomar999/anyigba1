import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Select'
import {
    MapPin,
    Search,
    Heart,
    Eye,
    Star,
    TrendingUp,
    Bell,
    Share2,
    ArrowRight
} from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'
import { useAuth } from '../../hooks/useAuth'
import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import DashboardStatsCards from '../../components/dashboard/DashboardStatsCards'
import PropertyLocationChart from '../../components/dashboard/PropertyLocationChart'
import PropertyTypeChart from '../../components/dashboard/PropertyTypeChart'
import BudgetRangeChart from '../../components/dashboard/BudgetRangeChart'
import {
    generateDashboardStats,
    generateLocationData,
    generatePropertyTypeData,
    generateBudgetRangeData,
    generateMarketTrendData,
    transformLocationDataForChart,
    transformPropertyTypeDataForChart,
    transformBudgetRangeDataForChart,
} from '../../utils/chartDataUtils'

// New Widget Imports
import RecentSearches from '../../components/dashboard/RecentSearches'
import SavedPropertiesWidget from '../../components/dashboard/SavedPropertiesWidget'
import RecommendedProperties from '../../components/dashboard/RecommendedProperties'
import InquiryHistory from '../../components/dashboard/InquiryHistory'
import PropertyComparison from '../../components/dashboard/PropertyComparison'

export default function BuyerDashboard() {
    const { user } = useAuth()
    const navigate = useNavigate()



    // Redirect to login if user is not authenticated
    useEffect(() => {
        if (!user) {
            navigate('/login')
        }
    }, [user, navigate])

    const [location, setLocation] = useState('')
    const [size, setSize] = useState('')
    const [priceMin, setPriceMin] = useState('')
    const [priceMax, setPriceMax] = useState('')
    const [savedProperties, setSavedProperties] = useState([1]) // IDs of saved properties

    // State for new features
    const [recentSearches, setRecentSearches] = useState([
        { id: 1, query: 'Land in East Legon', filters: ['Accra', 'Land', '$50k-$150k'] },
        { id: 2, query: 'Commercial Plots', filters: ['Tema', 'Commercial', '> 1 acre'] },
    ])
    const [inquiries] = useState([
        { id: 1, propertyName: 'Land at Accra CBD', agentName: 'Kwame Mensah', date: 'Oct 24', status: 'Replied' },
        { id: 2, propertyName: 'Beachfront Land', agentName: 'Sarah Doe', date: 'Oct 20', status: 'Pending' },
    ])
    const [compareList, setCompareList] = useState([])
    const [showCompareModal, setShowCompareModal] = useState(false)

    const properties = [
        {
            id: 1,
            name: 'Land at Accra CBD',
            size: '2.5 acres',
            price: '$125,000',
            status: 'verified',
            image: '🏙️',
            location: 'Accra, Greater Accra',
            description: 'Prime commercial land in CBD with excellent accessibility and high foot traffic.',
            features: ['Boundary Survey', 'Site Plan', 'Legal Documents'],
            views: 1240,
            favorites: 42
        },
        {
            id: 2,
            name: 'Land at Kumasi',
            size: '1.2 acres',
            price: '$60,000',
            status: 'pending',
            image: '🌳',
            location: 'Kumasi, Ashanti',
            description: 'Residential plot in a quiet neighborhood with easy access to amenities.',
            features: ['Property Valuation'],
            views: 890,
            favorites: 28
        },
        {
            id: 3,
            name: 'Commercial Plot - Tema',
            size: '3.0 acres',
            price: '$180,000',
            status: 'verified',
            image: '🏭',
            location: 'Tema, Greater Accra',
            description: 'Large commercial plot suitable for industrial or retail development.',
            features: ['Boundary Survey', 'Site Plan', 'Settlement Plan'],
            views: 1560,
            favorites: 67
        },
        {
            id: 4,
            name: 'Beachfront Land - Cape Coast',
            size: '4.5 acres',
            price: '$320,000',
            status: 'verified',
            image: '🏖️',
            location: 'Cape Coast, Central',
            description: 'Beautiful beachfront property with stunning ocean views and tourism potential.',
            features: ['Boundary Survey', 'Site Plan', 'Environmental Assessment'],
            views: 2100,
            favorites: 89
        },
    ]

    // Generate mock data for charts
    const dashboardStats = generateDashboardStats()
    const locationData = transformLocationDataForChart(generateLocationData())
    const propertyTypeData = transformPropertyTypeDataForChart(generatePropertyTypeData())
    const budgetRangeData = transformBudgetRangeDataForChart(generateBudgetRangeData())
    const marketData = generateMarketTrendData()

    // Event Handlers
    const handleViewDetails = (propertyId) => {
        navigate(`/properties/${propertyId}`)
    }

    const handleSaveProperty = (propertyId) => {
        if (savedProperties.includes(propertyId)) {
            // Unsave property
            setSavedProperties(prev => prev.filter(id => id !== propertyId))
        } else {
            // Save property
            setSavedProperties(prev => [...prev, propertyId])
        }
    }

    const handleShareProperty = (propertyId, propertyName) => {
        // In a real app, this would open a share dialog
        navigator.clipboard.writeText(`${window.location.origin}/properties/${propertyId}`)
        alert(`Link to ${propertyName} copied to clipboard!`)
    }

    const handleRequestInfo = (propertyId, propertyName) => {
        // In a real app, this would open a contact form
        alert(`Information request sent for ${propertyName}. The seller will contact you soon.`)
    }

    const handleApplyFilters = () => {
        // In a real app, this would trigger a search with filters
        console.log('Applying filters:', { location, size, priceMin, priceMax })
    }

    const handleSaveSearch = () => {
        alert('Search criteria saved! You will be notified of new listings matching these filters.')
    }

    const handleUpgradeAccount = () => {
        navigate('/buyer/upgrade')
    }

    const handleLocationClick = (location) => {
        console.log('Filter by location:', location)
    }

    const handleTypeClick = (type) => {
        console.log('Filter by type:', type)
    }

    // New Handlers
    const handleToggleCompare = (property) => {
        setCompareList(prev => {
            if (prev.find(p => p.id === property.id)) {
                return prev.filter(p => p.id !== property.id)
            }
            if (prev.length >= 3) {
                alert('You can only compare up to 3 properties')
                return prev
            }
            return [...prev, property]
        })
    }

    const handleApplySearch = (search) => {
        console.log('Applying search:', search)
        // logic to apply filters
    }

    const handleDeleteSearch = (id) => {
        setRecentSearches(prev => prev.filter(s => s.id !== id))
    }

    return (
        <DashboardLayout role="buyer">
            <div className="space-y-8">

                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">🔍 Explore Land Listings</h1>
                        <p className="text-gray-600 mt-1">Find your perfect property from verified sellers</p>
                    </div>
                    <Button
                        onClick={handleSaveSearch}
                    >
                        <Bell className="mr-2 h-4 w-4" />
                        Save Search
                    </Button>
                </div>

                {/* Stats Section */}
                <div>
                    <DashboardStatsCards stats={dashboardStats} />
                </div>

                {/* Personalization Section - New Widgets */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    <div className="xl:col-span-1">
                        <SavedPropertiesWidget properties={properties.filter(p => savedProperties.includes(p.id))} />
                    </div>
                    <div className="xl:col-span-1">
                        <RecentSearches searches={recentSearches} onApply={handleApplySearch} onDelete={handleDeleteSearch} />
                    </div>
                    <div className="xl:col-span-1">
                        <InquiryHistory inquiries={inquiries} />
                    </div>
                    <div className="xl:col-span-1">
                        <RecommendedProperties properties={[properties[1], properties[3]].map(p => ({ ...p, matchScore: 95 }))} />
                    </div>
                </div>

                {/* Compare Float/Button */}
                {compareList.length > 0 && (
                    <div className="fixed bottom-8 right-8 z-50">
                        <Button
                            className="shadow-xl rounded-full px-6 h-12 bg-primary text-white hover:bg-primary/90 transition-transform hover:scale-105 flex items-center gap-2"
                            onClick={() => setShowCompareModal(true)}
                        >
                            <ArrowRight className="w-5 h-5" />
                            Compare ({compareList.length})
                        </Button>
                    </div>
                )}

                {/* Analytics Section - New Charts */}
                <div>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-secondary">📊 Your Portfolio Analytics</h2>
                        <p className="text-gray-600 mt-1">Insights and trends from your saved properties</p>
                    </div>

                    {/* Top Row: Location and Type Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        <PropertyLocationChart
                            data={locationData}
                            onLocationClick={handleLocationClick}
                        />
                        <PropertyTypeChart
                            data={propertyTypeData}
                            onTypeClick={handleTypeClick}
                        />
                    </div>

                    {/* Middle Row: Budget Range Chart */}
                    <div className="grid grid-cols-1 gap-6 mb-6">
                        <BudgetRangeChart data={budgetRangeData} />
                    </div>

                    {/* Bottom Row: Market Trends and Premium Card */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <AnalyticsCard
                                title="Average Land Price Trends (Accra)"
                                data={marketData}
                                type="area"
                                color="#208C82"
                                description="Market price analysis over the last 6 months"
                            />
                        </div>
                        <div>
                            <Card className="bg-gradient-to-br from-primary to-teal-700 text-white border-none h-full shadow-xl">
                                <CardContent className="p-6 flex flex-col h-full justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <Star className="h-6 w-6 text-amber-300 fill-amber-300" />
                                            <h3 className="text-xl font-bold">Premium Access</h3>
                                        </div>
                                        <p className="text-teal-100 text-sm mb-6">
                                            Unlock detailed property history and direct surveyor contact.
                                        </p>
                                        <ul className="text-sm space-y-3 mb-6">
                                            <li className="flex items-center">
                                                <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                                                    <Bell className="h-3 w-3 text-white" />
                                                </div>
                                                Priority listing alerts
                                            </li>
                                            <li className="flex items-center">
                                                <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                                                    <Eye className="h-3 w-3 text-white" />
                                                </div>
                                                Exclusive property previews
                                            </li>
                                            <li className="flex items-center">
                                                <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center mr-3">
                                                    <Share2 className="h-3 w-3 text-white" />
                                                </div>
                                                Direct seller communication
                                            </li>
                                        </ul>
                                    </div>
                                    <Button
                                        variant="glass"
                                        className="w-full bg-white/20 hover:bg-white/30 text-white border-white/40"
                                        onClick={handleUpgradeAccount}
                                    >
                                        Upgrade Now
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>

                {/* Account Status Banner (if not verified) */}
                <div>
                    <Card className="border-amber-200 bg-amber-50/50 shadow-sm">
                        <CardContent className="p-4">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-xl animate-pulse">
                                        ⚠️
                                    </div>
                                    <div>
                                        <p className="font-bold text-amber-900">Account Status: Pending Verification</p>
                                        <p className="text-sm text-amber-700">Complete your profile to make purchase requests</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 w-full sm:w-auto">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-amber-300 text-amber-900 hover:bg-amber-100 w-full sm:w-auto"
                                    >
                                        Complete Profile
                                    </Button>
                                    <Button
                                        size="sm"
                                        className="bg-amber-600 hover:bg-amber-700 text-white w-full sm:w-auto"
                                    >
                                        Verify Now
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <div>
                    <Card className="shadow-md">
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Location</label>
                                    <Select value={location} onChange={(e) => setLocation(e.target.value)}>
                                        <option value="">Select location</option>
                                        <option value="accra">Accra</option>
                                        <option value="kumasi">Kumasi</option>
                                        <option value="tema">Tema</option>
                                        <option value="cape-coast">Cape Coast</option>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Size</label>
                                    <Select value={size} onChange={(e) => setSize(e.target.value)}>
                                        <option value="">Select size</option>
                                        <option value="small">0-1 acres</option>
                                        <option value="medium">1-3 acres</option>
                                        <option value="large">3+ acres</option>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Min Price</label>
                                    <Input
                                        type="number"
                                        placeholder="$0"
                                        value={priceMin}
                                        onChange={(e) => setPriceMin(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Max Price</label>
                                    <Input
                                        type="number"
                                        placeholder="$500,000"
                                        value={priceMax}
                                        onChange={(e) => setPriceMax(e.target.value)}
                                    />
                                </div>
                                <div className="flex items-end">
                                    <Button
                                        className="w-full"
                                        onClick={handleApplyFilters}
                                    >
                                        <Search className="h-4 w-4 mr-2" />
                                        Apply Filters
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Listings */}
                <div>
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-secondary">Featured Listings</h2>
                            <p className="text-sm text-gray-500">Showing {properties.length} results</p>
                        </div>

                        <div className="space-y-4">
                            {properties.map((property) => (
                                <div
                                    key={property.id}
                                >
                                    <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer border-none shadow-md">
                                        <CardContent className="p-6">
                                            <div className="flex flex-col lg:flex-row gap-6">
                                                <div className="w-full lg:w-48 h-32 bg-gray-100 rounded-xl flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300 shadow-inner">
                                                    {property.image}
                                                </div>
                                                <div className="flex-1 flex flex-col justify-between">
                                                    <div>
                                                        <div className="flex justify-between items-start mb-2">
                                                            <div>
                                                                <h3 className="font-bold text-xl text-secondary group-hover:text-primary transition-colors">{property.name}</h3>
                                                                <div className="flex items-center text-gray-500 text-sm mt-1">
                                                                    <MapPin className="h-3 w-3 mr-1" />
                                                                    {property.location}
                                                                </div>
                                                            </div>
                                                            <Badge variant={getStatusVariant(property.status)}>
                                                                {property.status}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-gray-600 text-sm mt-2 line-clamp-2">{property.description}</p>
                                                        <div className="flex flex-wrap gap-2 mt-3">
                                                            {property.features.map((feature, idx) => (
                                                                <span key={idx} className="px-2 py-1 bg-primary/5 text-primary text-xs rounded-full font-medium border border-primary/10">
                                                                    {feature}
                                                                </span>
                                                            ))}
                                                        </div>
                                                        <div className="flex gap-4 mt-4">
                                                            <div className="px-3 py-1 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 border border-gray-100">
                                                                {property.size}
                                                            </div>
                                                            <div className="px-3 py-1 bg-primary/5 rounded-lg text-sm font-bold text-primary border border-primary/10">
                                                                {property.price}
                                                            </div>
                                                            <div className="px-3 py-1 bg-gray-50 rounded-lg text-sm font-medium text-gray-500 border border-gray-100 flex items-center gap-1">
                                                                <TrendingUp className="h-3 w-3" /> {property.views}
                                                            </div>
                                                            <div className="px-3 py-1 bg-rose-50 rounded-lg text-sm font-medium text-rose-500 border border-rose-100 flex items-center gap-1">
                                                                <Heart className="h-3 w-3 fill-rose-500" /> {property.favorites}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-wrap gap-3 mt-6 sm:mt-0 pt-4 lg:pt-0 lg:justify-end">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                handleSaveProperty(property.id, property.name)
                                                            }}
                                                            className={savedProperties.includes(property.id) ? "text-rose-500 border-rose-200 hover:bg-rose-50" : ""}
                                                        >
                                                            <Heart className={`h-4 w-4 mr-2 ${savedProperties.includes(property.id) ? "fill-current" : ""}`} />
                                                            {savedProperties.includes(property.id) ? 'Saved' : 'Save'}
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                handleShareProperty(property.id, property.name)
                                                            }}
                                                        >
                                                            <Share2 className="h-4 w-4 mr-2" />
                                                            Share
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                handleRequestInfo(property.id, property.name)
                                                            }}
                                                        >
                                                            Request Info
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant={compareList.find(p => p.id === property.id) ? "default" : "outline"}
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                handleToggleCompare(property)
                                                            }}
                                                            className={compareList.find(p => p.id === property.id) ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                                                        >
                                                            {compareList.find(p => p.id === property.id) ? "Added" : "Compare"}
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="secondary"
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                handleViewDetails(property.id, property.name)
                                                            }}
                                                        >
                                                            View Details
                                                            <ArrowRight className="ml-2 h-3 w-3" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <PropertyComparison
                    properties={compareList}
                    isOpen={showCompareModal}
                    onClose={() => setShowCompareModal(false)}
                />
            </div>
        </DashboardLayout>
    )
}