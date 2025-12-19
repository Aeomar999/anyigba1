import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useToast } from '../../hooks/useToast'
import DashboardLayout from '../../layouts/DashboardLayout'
import { SkeletonList } from '../../components/ui/Skeleton'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import SellerStatsCards from '../../components/dashboard/SellerStatsCards'
import ListingPerformanceChart from '../../components/dashboard/ListingPerformanceChart'
import EngagementTimelineChart from '../../components/dashboard/EngagementTimelineChart'
import PropertyTypeChart from '../../components/dashboard/PropertyTypeChart'
import ImageUpload from '../../components/ui/ImageUpload'
import DocumentUpload from '../../components/ui/DocumentUpload'
import {
    generateSellerStats,
    generateListingPerformanceData,
    generateInquiryTimelineData
} from '../../utils/chartDataUtils'
import {
    MapPin,
    Plus,
    Edit,
    Eye,
    Calendar,
    ArrowRight,
    Home,
    Trees,
    MessageCircle,
    CheckCircle,
    Clock,
    TrendingUp,
    Info,
    ChevronRight,
    BarChart3,
    ClipboardList,
    Mail,
    Phone,
    Archive,
    Download,
    XCircle,
    AlertTriangle,
    MinusCircle,
    X,
    Send
} from 'lucide-react'

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100 }
    }
}

const getStatusVariant = (status) => {
    switch (status) {
        case 'verified':
        case 'active':
            return 'success'
        case 'pending':
            return 'warning'
        case 'archived':
            return 'secondary'
        case 'sold':
            return 'info'
        default:
            return 'default'
    }
}

export default function SellerDashboard() {
    const navigate = useNavigate()
    const { toast } = useToast()
    const [loading, setLoading] = useState(true)

    // State for dashboard data
    const [stats, setStats] = useState(null)
    const [performanceData, setPerformanceData] = useState([])
    const [timelineData, setTimelineData] = useState([])

    // State for listings management
    const [listings, setListings] = useState([
        { id: 1, name: 'Land at Accra CBD', size: '2.5 acres', status: 'pending', location: 'Accra, Greater Accra', price: '$125,000', views: 124, image: null, type: 'land', verificationStatus: 'pending', surveyStatus: 'pending' },
        { id: 2, name: 'Land at Kumasi', size: '1.2 acres', status: 'active', location: 'Kumasi, Ashanti', price: '$60,000', views: 87, image: null, type: 'land', verificationStatus: 'verified', surveyStatus: 'completed' },
        { id: 3, name: 'Commercial Plot - Tema', size: '3.0 acres', status: 'active', location: 'Tema, Greater Accra', price: '$180,000', views: 156, image: null, type: 'land', verificationStatus: 'verified', surveyStatus: 'completed' },
        { id: 4, name: 'Residential Property - East Legon', size: '4 bedrooms', status: 'sold', location: 'East Legon, Accra', price: '$285,000', views: 342, image: null, type: 'property', verificationStatus: 'verified', surveyStatus: 'completed' },
        { id: 5, name: 'Modern 3BR House - Airport Residential', size: '3 bedrooms', status: 'active', location: 'Airport, Accra', price: '$220,000', views: 198, image: null, type: 'property', verificationStatus: 'pending', surveyStatus: 'scheduled' },
        { id: 6, name: 'Luxury Apartment - Cantonments', size: '2 bedrooms', status: 'active', location: 'Cantonments, Accra', price: '$150,000', views: 245, image: null, type: 'property', verificationStatus: 'verified', surveyStatus: 'completed' },
        { id: 7, name: 'Agricultural Land - Volta Region', size: '10 acres', status: 'active', location: 'Ho, Volta', price: '$95,000', views: 76, image: null, type: 'land', verificationStatus: 'rejected', surveyStatus: 'pending' },
        { id: 8, name: 'Office Complex - Spintex', size: '5 floors', status: 'pending', location: 'Spintex, Accra', price: '$450,000', views: 289, image: null, type: 'property', verificationStatus: 'pending', surveyStatus: 'pending' },
    ])

    const [showRequestModal, setShowRequestModal] = useState(false)
    const [showSurveyModal, setShowSurveyModal] = useState(false)
    const [showInquiryModal, setShowInquiryModal] = useState(false)
    const [selectedListingForSurvey, setSelectedListingForSurvey] = useState(null)
    const [selectedListingForInquiry, setSelectedListingForInquiry] = useState(null)

    const [newListingRequest, setNewListingRequest] = useState({
        name: '',
        type: 'land',
        size: '',
        location: '',
        price: '',
        description: '',
        images: []
    })

    // Load initial data
    useEffect(() => {
        // Simulate network delay to show skeletons
        const timer = setTimeout(() => {
            setStats(generateSellerStats())
            setPerformanceData(generateListingPerformanceData())
            setTimelineData(generateInquiryTimelineData())
            setLoading(false)
        }, 1500)
        return () => clearTimeout(timer)
    }, [])

    // Event Handlers
    const handleRequestListing = () => {
        setShowRequestModal(true)
    }

    const handleSubmitRequest = () => {
        if (newListingRequest.name && newListingRequest.size && newListingRequest.price && newListingRequest.location) {
            // In a real app, this sends a request to the admin
            const newListings = [...listings, {
                id: listings.length + 1,
                ...newListingRequest,
                status: 'pending', // Initially pending admin approval
                views: 0,
                image: newListingRequest.images.length > 0 ? newListingRequest.images[0].preview : null
            }]
            setListings(newListings)
            setNewListingRequest({ name: '', type: 'land', size: '', location: '', price: '', description: '', images: [] })
            setShowRequestModal(false)
            toast.success('Listing request submitted to Admin! It will be reviewed shortly.')
        } else {
            toast.error('Please fill in all required fields')
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setNewListingRequest(prev => ({ ...prev, [name]: value }))
    }

    const handleEditListing = (listingId) => {
        navigate(`/seller/listings/edit/${listingId}`)
    }

    const handleViewDetails = (listingId) => {
        navigate(`/seller/listings/${listingId}`)
    }

    const handleRequestSurvey = (listingId) => {
        const listing = listings.find(l => l.id === listingId)
        setSelectedListingForSurvey(listing)
        setShowSurveyModal(true)
    }

    const handleViewInquiries = (listingId) => {
        const listing = listings.find(l => l.id === listingId)
        setSelectedListingForInquiry(listing)
        setShowInquiryModal(true)
    }

    const handleViewAll = () => {
        navigate('/seller/listings')
    }

    return (
        <DashboardLayout role="seller">
            {loading ? (
                <div className="space-y-8 pb-10">
                    <div className="flex justify-between items-end">
                        <div className="space-y-2">
                            <SkeletonList count={1} width={300} height={32} />
                            <SkeletonList count={1} width={400} height={20} />
                        </div>
                        <SkeletonList count={1} width={180} height={44} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map(i => (
                            <SkeletonList key={i} count={1} height={128} className="w-full" />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
                        <SkeletonList count={1} height="100%" />
                        <SkeletonList count={1} height="100%" />
                    </div>
                </div>
            ) : (
                <motion.div
                    className="space-y-8 pb-10"
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                >
                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white shadow-lg">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold mb-2">Welcome back, Seller!</h1>
                                <p className="opacity-90 max-w-2xl">Manage your property listings, track performance, and engage with potential buyers through your dashboard.</p>
                            </div>
                            <Button
                                onClick={handleRequestListing}
                                className="h-11 px-6 bg-white text-primary hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all"
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Request New Listing
                            </Button>
                        </div>
                    </div>
                    {/* Breadcrumb Navigation */}
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                        <Home className="h-4 w-4 mr-2 text-gray-400" />
                        <span>Seller Dashboard</span>
                        <ChevronRight className="h-4 w-4 mx-2" />
                        <span className="text-gray-900 font-medium">Overview</span>
                    </div>

                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                        <motion.div variants={itemVariants}>
                            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
                            <p className="text-gray-500 mt-1">Monitor your property portfolio and sales performance</p>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={() => navigate('/seller/analytics')}
                                className="flex items-center gap-2"
                            >
                                <BarChart3 className="h-4 w-4" />
                                <span>Full Analytics</span>
                            </Button>
                            <Button
                                onClick={handleRequestListing}
                                className="flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>New Listing</span>
                            </Button>
                        </motion.div>
                    </div>

                    {/* Quick Stats Cards */}
                    <motion.div variants={itemVariants}>
                        <SellerStatsCards stats={stats} />
                    </motion.div>

                    {/* Quick Actions */}
                    <motion.div variants={itemVariants}>
                        <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                                    Quick Actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <Button
                                        variant="outline"
                                        className="flex flex-col items-center justify-center h-24"
                                        onClick={handleRequestListing}
                                    >
                                        <Plus className="h-5 w-5 mb-1" />
                                        <span className="text-xs">New Listing</span>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex flex-col items-center justify-center h-24"
                                        onClick={() => navigate('/seller/listings')}
                                    >
                                        <MapPin className="h-5 w-5 mb-1" />
                                        <span className="text-xs">My Listings</span>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex flex-col items-center justify-center h-24"
                                        onClick={() => navigate('/seller/surveys')}
                                    >
                                        <ClipboardList className="h-5 w-5 mb-1" />
                                        <span className="text-xs">Surveys</span>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex flex-col items-center justify-center h-24"
                                        onClick={() => navigate('/seller/analytics')}
                                    >
                                        <BarChart3 className="h-5 w-5 mb-1" />
                                        <span className="text-xs">Analytics</span>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <motion.div variants={itemVariants} className="h-full">
                            <EngagementTimelineChart data={timelineData} />
                        </motion.div>
                        <motion.div variants={itemVariants} className="h-full">
                            <ListingPerformanceChart data={performanceData} />
                        </motion.div>
                    </div>

                    {/* Sales Pipeline */}
                    <motion.div variants={itemVariants}>
                        <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                            <TrendingUp className="h-5 w-5 text-primary" />
                                            Sales Pipeline
                                        </CardTitle>
                                        <p className="text-sm text-gray-500">Your properties by listing stage</p>
                                    </div>
                                    <div className="group relative">
                                        <Info className="h-4 w-4 text-gray-400 cursor-help" />
                                        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-64 bg-gray-800 text-white text-xs rounded-lg p-3 z-10">
                                            <p>Track your properties through the listing process from draft to sold. Focus on moving properties forward in the pipeline.</p>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {[
                                        { stage: 'Draft', count: listings.filter(l => l.status === 'draft').length, color: 'bg-gray-400', max: 5 },
                                        { stage: 'Pending Verification', count: listings.filter(l => l.status === 'pending').length, color: 'bg-amber-500', max: 5 },
                                        { stage: 'Active', count: listings.filter(l => l.status === 'active').length, color: 'bg-green-500', max: 10 },
                                        { stage: 'Under Offer', count: 2, color: 'bg-blue-500', max: 5 },
                                        { stage: 'Sold', count: listings.filter(l => l.status === 'sold').length, color: 'bg-purple-500', max: 5 }
                                    ].map((pipeline, index) => (
                                        <div key={index}>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-sm font-medium text-gray-700">{pipeline.stage}</span>
                                                <span className="text-sm text-gray-500">{pipeline.count}/{pipeline.max}</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                                <div
                                                    className={`${pipeline.color} h-2.5 rounded-full`}
                                                    style={{ width: `${Math.min((pipeline.count / pipeline.max) * 100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Market Insights */}
                    <motion.div variants={itemVariants}>
                        <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                            <BarChart3 className="h-5 w-5 text-primary" />
                                            Market Insights
                                        </CardTitle>
                                        <p className="text-sm text-gray-500">Pricing analysis and location performance</p>
                                    </div>
                                    <div className="group relative">
                                        <Info className="h-4 w-4 text-gray-400 cursor-help" />
                                        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-64 bg-gray-800 text-white text-xs rounded-lg p-3 z-10">
                                            <p>Compare your property prices with market averages to ensure competitive pricing and maximize your selling potential.</p>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-lg border border-blue-100">
                                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                                            Price Comparison
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-600">Your Avg. Price/Acre</span>
                                                <span className="font-semibold text-gray-900">$62,500</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-600">Market Avg. Price/Acre</span>
                                                <span className="font-semibold text-gray-900">$60,000</span>
                                            </div>
                                            <div className="pt-2 border-t border-gray-200">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-medium text-gray-700">Premium</span>
                                                    <Badge variant="success" className="text-xs">
                                                        +4.2%
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">Above market average</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-lg border border-amber-100">
                                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                            <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                                            Location Performance
                                        </h3>
                                        <div className="space-y-3">
                                            {[
                                                { location: 'Accra', performance: 85, color: 'bg-green-500' },
                                                { location: 'Kumasi', performance: 72, color: 'bg-blue-500' },
                                                { location: 'Tema', performance: 68, color: 'bg-amber-500' }
                                            ].map((item, index) => (
                                                <div key={index}>
                                                    <div className="flex justify-between mb-1">
                                                        <span className="text-sm text-gray-700">{item.location}</span>
                                                        <span className="text-sm font-medium text-gray-900">{item.performance}%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div
                                                            className={`${item.color} h-2 rounded-full`}
                                                            style={{ width: `${item.performance}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Property Type Breakdown */}
                    <motion.div variants={itemVariants}>
                        <PropertyTypeChart data={(() => {
                            const landListings = listings.filter(l => l.type === 'land')
                            const propertyListings = listings.filter(l => l.type === 'property')

                            const calculateTotal = (list) => list.reduce((sum, item) => {
                                const price = parseInt(item.price.replace(/[$,]/g, ''))
                                return sum + price
                            }, 0)

                            const calculateAvg = (total, count) => count > 0 ? Math.round(total / count) : 0

                            const landTotal = calculateTotal(landListings)
                            const propertyTotal = calculateTotal(propertyListings)

                            return [
                                {
                                    name: 'Land',
                                    value: landListings.length,
                                    totalValue: landTotal,
                                    avgPrice: calculateAvg(landTotal, landListings.length)
                                },
                                {
                                    name: 'Improved Property',
                                    value: propertyListings.length,
                                    totalValue: propertyTotal,
                                    avgPrice: calculateAvg(propertyTotal, propertyListings.length)
                                }
                            ]
                        })()} />
                    </motion.div>

                    {/* Recent Inquiries */}
                    <motion.div variants={itemVariants} className="pt-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Recent Inquiries</h2>
                            <Button
                                variant="ghost"
                                className="text-primary hover:text-primary/80 group"
                            >
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                View All Inquiries
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {[1, 2, 3].map((inquiry) => (
                                <motion.div
                                    key={inquiry}
                                    whileHover={{ y: -5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                                        <CardContent className="p-5 relative">
                                            <div className="flex items-start gap-3 mb-4">
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <MessageCircle className="h-5 w-5 text-primary" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900">John Doe</h3>
                                                    <p className="text-sm text-gray-500">2 hours ago</p>
                                                </div>
                                            </div>
                                            <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                                                I&apos;m interested in your property. Can you provide more details about the location and accessibility?
                                            </p>
                                            <div className="flex justify-between items-center">
                                                <Badge variant="secondary" className="text-xs">
                                                    Residential Property
                                                </Badge>
                                                <Button size="sm" variant="outline" className="h-8 text-xs">
                                                    Respond
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Active Listings Preview */}
                    <motion.div variants={itemVariants} className="pt-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Recent Listings</h2>
                            <Button
                                variant="ghost"
                                onClick={handleViewAll}
                                className="text-primary hover:text-primary/80 group"
                            >
                                View All Listings
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {listings.filter(l => l.status !== 'archived').slice(0, 6).map((listing) => (
                                <motion.div
                                    key={listing.id}
                                    whileHover={{ y: -5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                                        <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 relative group-hover:scale-105 transition-transform duration-500 rounded-t-lg overflow-hidden">
                                            {listing.image ? (
                                                <img src={listing.image} alt={listing.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-50">
                                                    <MapPin className="h-12 w-12" />
                                                </div>
                                            )}
                                            <div className="absolute top-3 left-3 flex gap-2">
                                                <Badge
                                                    variant={listing.type === 'land' ? 'default' : 'secondary'}
                                                    className="shadow-sm flex items-center gap-1 backdrop-blur-sm bg-white/80"
                                                >
                                                    {listing.type === 'land' ? <Trees className="h-3 w-3" /> : <Home className="h-3 w-3" />}
                                                    {listing.type === 'land' ? 'Land' : 'Property'}
                                                </Badge>
                                                <Badge variant={getStatusVariant(listing.status)} className="shadow-sm backdrop-blur-sm bg-white/80">
                                                    {listing.status}
                                                </Badge>
                                            </div>
                                        </div>
                                        <CardContent className="p-5 relative">
                                            <div className="flex flex-col h-full">
                                                <div className="mb-4">
                                                    <h3 className="font-bold text-lg text-gray-900 truncate" title={listing.name}>
                                                        {listing.name}
                                                    </h3>
                                                    <div className="flex items-center text-gray-500 text-sm mt-1">
                                                        <MapPin className="h-3.5 w-3.5 mr-1 text-gray-400" />
                                                        <span className="truncate">{listing.location}</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-3 gap-2 mb-4">
                                                    <div className="bg-gray-50 p-2 rounded-lg text-center">
                                                        <p className="text-xs text-gray-500">Price</p>
                                                        <p className="font-semibold text-gray-900">{listing.price}</p>
                                                    </div>
                                                    <div className="bg-gray-50 p-2 rounded-lg text-center">
                                                        <p className="text-xs text-gray-500">Size</p>
                                                        <p className="font-semibold text-gray-900">{listing.size}</p>
                                                    </div>
                                                    <div className="bg-gray-50 p-2 rounded-lg text-center">
                                                        <p className="text-xs text-gray-500">Views</p>
                                                        <p className="font-semibold text-gray-900 flex items-center justify-center">
                                                            <Eye className="h-3 w-3 mr-1" />
                                                            {listing.views}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Document & Survey Status */}
                                                <div className="flex gap-2 mb-4">
                                                    <Badge
                                                        variant={
                                                            listing.verificationStatus === 'verified' ? 'success' :
                                                                listing.verificationStatus === 'rejected' ? 'destructive' : 'warning'
                                                        }
                                                        className="text-xs flex items-center gap-1"
                                                    >
                                                        {listing.verificationStatus === 'verified' ? <CheckCircle className="h-3 w-3" /> :
                                                            listing.verificationStatus === 'rejected' ? <XCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                                        Doc: {listing.verificationStatus}
                                                    </Badge>
                                                    <Badge
                                                        variant={
                                                            listing.surveyStatus === 'completed' ? 'success' :
                                                                listing.surveyStatus === 'scheduled' ? 'info' : 'warning'
                                                        }
                                                        className="text-xs flex items-center gap-1"
                                                    >
                                                        {listing.surveyStatus === 'completed' ? <CheckCircle className="h-3 w-3" /> :
                                                            listing.surveyStatus === 'scheduled' ? <Calendar className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                                        Survey: {listing.surveyStatus}
                                                    </Badge>
                                                </div>

                                                <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-gray-100">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleEditListing(listing.id)}
                                                        className="flex-1 text-xs h-8 min-w-[80px]"
                                                    >
                                                        <Edit className="h-3.5 w-3.5 mr-1" />
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="secondary"
                                                        onClick={() => handleViewDetails(listing.id)}
                                                        className="flex-1 text-xs h-8 bg-primary/5 text-primary hover:bg-primary/10 border-none min-w-[80px]"
                                                    >
                                                        Details
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleRequestSurvey(listing.id)}
                                                        className="flex-1 text-xs h-8 min-w-[80px]"
                                                        disabled={listing.surveyStatus === 'completed' || listing.surveyStatus === 'scheduled'}
                                                    >
                                                        <Calendar className="h-3.5 w-3.5 mr-1" />
                                                        {listing.surveyStatus === 'completed' ? 'View' : 'Survey'}
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleViewInquiries(listing.id)}
                                                        className="flex-1 text-xs h-8 min-w-[80px]"
                                                    >
                                                        <MessageCircle className="h-3.5 w-3.5 mr-1" />
                                                        {Math.floor(Math.random() * 5)}
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Request Listing Modal */}
                    <Modal open={showRequestModal} onClose={() => setShowRequestModal(false)}>
                        <ModalHeader>
                            <div>
                                <ModalTitle className="flex items-center gap-2">
                                    <Plus className="h-5 w-5 text-primary" />
                                    Request New Listing
                                </ModalTitle>
                                <p className="text-sm text-gray-500 mt-1">Submit your property for admin review and verification</p>
                            </div>
                        </ModalHeader>
                        <ModalContent className="space-y-6 max-h-[70vh] overflow-y-auto">
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <div className="flex gap-3">
                                    <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-blue-800 font-medium mb-1">Listing Process Overview</p>
                                        <p className="text-blue-700 text-sm">Your listing will go through verification by our team. This typically takes 24-48 hours. You&apos;ll receive notifications at each stage.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                        <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                                        Property Details
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Listing Type *</label>
                                            <Select
                                                name="type"
                                                value={newListingRequest.type}
                                                onChange={handleInputChange}
                                            >
                                                <option value="land">Land</option>
                                                <option value="property">Property</option>
                                            </Select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">{newListingRequest.type === 'land' ? 'Land' : 'Property'} Name *</label>
                                            <Input
                                                name="name"
                                                value={newListingRequest.name}
                                                onChange={handleInputChange}
                                                placeholder={newListingRequest.type === 'land' ? 'e.g., Land at Accra CBD' : 'e.g., 4 Bedroom House in East Legon'}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">{newListingRequest.type === 'land' ? 'Size (acres)' : 'Size (bedrooms/sqm)'} *</label>
                                            <Input
                                                name="size"
                                                value={newListingRequest.size}
                                                onChange={handleInputChange}
                                                placeholder={newListingRequest.type === 'land' ? 'e.g., 2.5 acres' : 'e.g., 4 bedrooms'}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Estimated Price *</label>
                                            <Input
                                                name="price"
                                                value={newListingRequest.price}
                                                onChange={handleInputChange}
                                                placeholder="e.g., $125,000"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                        <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                                        Location & Media
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Location *</label>
                                            <Input
                                                name="location"
                                                value={newListingRequest.location}
                                                onChange={handleInputChange}
                                                placeholder="e.g., Accra, Greater Accra"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1 text-gray-700">Description</label>
                                            <Textarea
                                                name="description"
                                                value={newListingRequest.description}
                                                onChange={handleInputChange}
                                                placeholder="Describe your property..."
                                                rows={3}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2 text-gray-700">Property Images (Optional Draft)</label>
                                            <ImageUpload
                                                images={newListingRequest.images}
                                                onChange={(files) => setNewListingRequest({ ...newListingRequest, images: files })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                                    Required Documents
                                </h3>

                                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 mb-4">
                                    <div className="flex gap-3">
                                        <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-amber-800 font-medium mb-1">Document Submission Required</p>
                                            <p className="text-amber-700 text-sm">You must upload all required documents for verification. Incomplete submissions will delay the process.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="font-medium text-gray-700 mb-2">Document Requirements:</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex items-center p-3 bg-white border border-gray-200 rounded-lg">
                                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                            <span className="text-sm">Land Deed/Title (required)</span>
                                        </div>
                                        <div className="flex items-center p-3 bg-white border border-gray-200 rounded-lg">
                                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                            <span className="text-sm">Survey Report (required)</span>
                                        </div>
                                        <div className="flex items-center p-3 bg-white border border-gray-200 rounded-lg">
                                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                            <span className="text-sm">Location Map (required)</span>
                                        </div>
                                        <div className="flex items-center p-3 bg-white border border-gray-200 rounded-lg">
                                            <MinusCircle className="h-4 w-4 text-gray-400 mr-2" />
                                            <span className="text-sm">Boundary Marks Proof (optional)</span>
                                        </div>
                                    </div>
                                </div>

                                <DocumentUpload
                                    documents={newListingRequest.documents || []}
                                    onChange={(docs) => setNewListingRequest({ ...newListingRequest, documents: docs })}
                                    maxDocuments={10}
                                />
                            </div>
                        </ModalContent>
                        <ModalFooter className="flex justify-between">
                            <Button variant="outline" onClick={() => setShowRequestModal(false)}>
                                <X className="h-4 w-4 mr-2" />
                                Cancel
                            </Button>
                            <div className="flex gap-2">
                                <Button variant="secondary" onClick={() => {
                                    // Reset form
                                    setNewListingRequest({
                                        name: '',
                                        type: 'land',
                                        size: '',
                                        location: '',
                                        price: '',
                                        description: '',
                                        images: []
                                    });
                                }}>
                                    Reset
                                </Button>
                                <Button onClick={handleSubmitRequest} className="flex items-center">
                                    <Send className="h-4 w-4 mr-2" />
                                    Submit for Review
                                </Button>
                            </div>
                        </ModalFooter>
                    </Modal>

                    {/* Survey Request Modal */}
                    <Modal open={showSurveyModal} onClose={() => setShowSurveyModal(false)}>
                        <ModalHeader>
                            <div>
                                <ModalTitle className="flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-primary" />
                                    Request Survey: {selectedListingForSurvey?.name}
                                </ModalTitle>
                                <p className="text-sm text-gray-500 mt-1">Schedule a professional survey for your property</p>
                            </div>
                        </ModalHeader>
                        <ModalContent className="space-y-6 max-h-[70vh] overflow-y-auto">
                            <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                                <div className="flex gap-3">
                                    <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-amber-800 font-medium mb-1">Survey Requirements</p>
                                        <p className="text-amber-700 text-sm">A survey is required before your property can be published. This ensures accurate property boundaries and legal compliance.</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                                    Survey Type
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        { type: 'Land Boundary Survey', description: 'Defines exact property boundaries and measurements' },
                                        { type: 'Property Valuation', description: 'Professional assessment of current market value' },
                                        { type: 'Site Plan', description: 'Detailed layout showing structures and improvements' },
                                        { type: 'Settlement Plan', description: 'Legal document for property subdivision' }
                                    ].map((item, index) => (
                                        <label key={index} className="flex items-start p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                                            <input type="checkbox" className="mt-1 mr-3 h-4 w-4 text-primary rounded border-gray-300 focus:ring-primary" />
                                            <div>
                                                <span className="text-sm font-medium text-gray-900">{item.type}</span>
                                                <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                    Scheduling
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-gray-700">Preferred Date</label>
                                        <Input type="date" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-gray-700">Time Preference</label>
                                        <Select>
                                            <option>Morning (8AM-12PM)</option>
                                            <option>Afternoon (12PM-4PM)</option>
                                            <option>Evening (4PM-6PM)</option>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                                    Additional Information
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-gray-700">Access Instructions</label>
                                        <Textarea placeholder="Provide directions, gate codes, or contact person for surveyor access..." rows={3} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-gray-700">Special Requirements</label>
                                        <Textarea placeholder="Any specific concerns or requirements for the survey..." rows={2} />
                                    </div>
                                </div>
                            </div>
                        </ModalContent>
                        <ModalFooter className="flex justify-between">
                            <Button variant="outline" onClick={() => setShowSurveyModal(false)}>
                                <X className="h-4 w-4 mr-2" />
                                Cancel
                            </Button>
                            <Button onClick={() => setShowSurveyModal(false)} className="flex items-center">
                                <Send className="h-4 w-4 mr-2" />
                                Submit Survey Request
                            </Button>
                        </ModalFooter>
                    </Modal>

                    {/* Inquiry Management Modal */}
                    <Modal open={showInquiryModal} onClose={() => setShowInquiryModal(false)}>
                        <ModalHeader>
                            <div>
                                <ModalTitle className="flex items-center gap-2">
                                    <MessageCircle className="h-5 w-5 text-primary" />
                                    Inquiries for: {selectedListingForInquiry?.name}
                                </ModalTitle>
                                <p className="text-sm text-gray-500 mt-1">Manage buyer inquiries and respond to interested parties</p>
                            </div>
                        </ModalHeader>
                        <ModalContent className="space-y-6 max-h-[70vh] overflow-y-auto">
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <div className="flex gap-3">
                                    <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-blue-800 font-medium mb-1">Inquiry Management Tips</p>
                                        <p className="text-blue-700 text-sm">Respond to inquiries within 24 hours for best engagement. Provide detailed information and schedule viewings promptly.</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                                    Recent Inquiries
                                </h3>

                                <div className="space-y-4">
                                    {[1, 2, 3].map((inquiry) => (
                                        <div key={inquiry} className="border border-gray-200 rounded-lg p-5 hover:bg-gray-50 transition-colors shadow-sm">
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                                                            JD
                                                        </div>
                                                        John Doe
                                                    </h3>
                                                    <p className="text-sm text-gray-500 mt-1">Dec 15, 2025 at 10:30 AM</p>
                                                </div>
                                                <Badge variant="secondary" className="text-xs">
                                                    New
                                                </Badge>
                                            </div>
                                            <p className="text-gray-700 text-sm mb-4 bg-gray-50 p-3 rounded-lg">
                                                I&apos;m very interested in this property. Could you provide more details about the location and accessibility? Also, what is the timeline for completion of the survey?
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                <Button size="sm" variant="outline" className="text-xs flex items-center">
                                                    <MessageCircle className="h-3 w-3 mr-1" />
                                                    Reply
                                                </Button>
                                                <Button size="sm" variant="outline" className="text-xs flex items-center">
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    Schedule Viewing
                                                </Button>
                                                <Button size="sm" variant="outline" className="text-xs flex items-center">
                                                    <Phone className="h-3 w-3 mr-1" />
                                                    Call Buyer
                                                </Button>
                                                <Button size="sm" variant="destructive" className="text-xs ml-auto flex items-center">
                                                    <Archive className="h-3 w-3 mr-1" />
                                                    Archive
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                    Quick Actions
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <Button variant="outline" className="flex flex-col items-center justify-center p-4 h-auto">
                                        <Mail className="h-5 w-5 mb-2" />
                                        <span className="text-sm">Bulk Reply</span>
                                    </Button>
                                    <Button variant="outline" className="flex flex-col items-center justify-center p-4 h-auto">
                                        <Calendar className="h-5 w-5 mb-2" />
                                        <span className="text-sm">Schedule All</span>
                                    </Button>
                                    <Button variant="outline" className="flex flex-col items-center justify-center p-4 h-auto">
                                        <Download className="h-5 w-5 mb-2" />
                                        <span className="text-sm">Export Inquiries</span>
                                    </Button>
                                </div>
                            </div>
                        </ModalContent>
                        <ModalFooter className="flex justify-between">
                            <Button variant="outline" onClick={() => setShowInquiryModal(false)}>
                                <X className="h-4 w-4 mr-2" />
                                Close
                            </Button>
                            <Button className="flex items-center">
                                <MessageCircle className="h-4 w-4 mr-2" />
                                View All Inquiries
                            </Button>
                        </ModalFooter>
                    </Modal>
                </motion.div>
            )}
        </DashboardLayout>
    )
}