import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import {
    Bell,
    Check,
    X,
    Trash2,
    MapPin,
    FileText,
    AlertCircle,
    DollarSign,
    Settings,
    CheckSquare,
    Square
} from 'lucide-react'

export default function Notifications() {
    const navigate = useNavigate()
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'property', title: 'New View on Listing', message: 'Your property "Commercial Land in Accra CBD" has been viewed', time: '2 mins ago', read: false },
        { id: 2, type: 'survey', title: 'Survey Request Accepted', message: 'Your survey request for LND-001 has been accepted', time: '1 hour ago', read: false },
        { id: 3, type: 'offer', title: 'New Offer Received', message: 'You have received an offer for your property in Kumasi', time: '3 hours ago', read: true },
        { id: 4, type: 'payment', title: 'Payment Received', message: 'Payment for property listing has been processed', time: '1 day ago', read: true },
        { id: 5, type: 'system', title: 'Profile Verification', message: 'Your profile has been successfully verified', time: '2 days ago', read: true },
        { id: 6, type: 'property', title: 'Listing Expired', message: 'Your listing "Agricultural Land in Tamale" has expired', time: '3 days ago', read: true },
    ])

    const [categoryFilter, setCategoryFilter] = useState('all')
    const [selectedNotifications, setSelectedNotifications] = useState([])
    const [showPreferences, setShowPreferences] = useState(false)
    const [preferences, setPreferences] = useState({
        property: true,
        survey: true,
        offer: true,
        payment: true,
        system: false
    })

    // Filter notifications by category
    const filteredNotifications = useMemo(() => {
        if (categoryFilter === 'all') return notifications
        if (categoryFilter === 'unread') return notifications.filter(n => !n.read)
        return notifications.filter(n => n.type === categoryFilter)
    }, [notifications, categoryFilter])

    const unreadCount = notifications.filter(n => !n.read).length
    const categoryCounts = {
        all: notifications.length,
        unread: unreadCount,
        property: notifications.filter(n => n.type === 'property').length,
        survey: notifications.filter(n => n.type === 'survey').length,
        offer: notifications.filter(n => n.type === 'offer').length,
        payment: notifications.filter(n => n.type === 'payment').length,
        system: notifications.filter(n => n.type === 'system').length
    }

    const handleMarkAsRead = (id) => {
        setNotifications(notifications.map(notification =>
            notification.id === id ? { ...notification, read: true } : notification
        ))
        // Navigate based on type
        const notification = notifications.find(n => n.id === id)
        if (notification) {
            if (notification.type === 'property' || notification.type === 'offer') {
                navigate('/seller/listings')
            } else if (notification.type === 'survey') {
                navigate('/seller/surveys')
            }
        }
    }

    const handleMarkAsUnread = (id) => {
        setNotifications(notifications.map(notification =>
            notification.id === id ? { ...notification, read: false } : notification
        ))
    }

    const handleDeleteNotification = (id) => {
        setNotifications(notifications.filter(notification => notification.id !== id))
        setSelectedNotifications(selectedNotifications.filter(sid => sid !== id))
    }

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(notification => ({ ...notification, read: true })))
    }

    const handleToggleSelection = (id) => {
        setSelectedNotifications(prev =>
            prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
        )
    }

    const handleSelectAll = () => {
        if (selectedNotifications.length === filteredNotifications.length) {
            setSelectedNotifications([])
        } else {
            setSelectedNotifications(filteredNotifications.map(n => n.id))
        }
    }

    const handleBulkMarkAsRead = () => {
        setNotifications(notifications.map(n =>
            selectedNotifications.includes(n.id) ? { ...n, read: true } : n
        ))
        setSelectedNotifications([])
    }

    const handleBulkDelete = () => {
        if (window.confirm(`Delete ${selectedNotifications.length} notifications?`)) {
            setNotifications(notifications.filter(n => !selectedNotifications.includes(n.id)))
            setSelectedNotifications([])
        }
    }

    const handleSavePreferences = () => {
        console.log('Saving preferences:', preferences)
        setShowPreferences(false)
    }

    const getIcon = (type) => {
        switch (type) {
            case 'property': return <MapPin className="h-5 w-5 text-green-500" />
            case 'survey': return <FileText className="h-5 w-5 text-purple-500" />
            case 'offer': return <AlertCircle className="h-5 w-5 text-blue-500" />
            case 'payment': return <DollarSign className="h-5 w-5 text-amber-500" />
            case 'system': return <Bell className="h-5 w-5 text-gray-500" />
            default: return <Bell className="h-5 w-5 text-gray-500" />
        }
    }

    const getBadgeVariant = (type) => {
        switch (type) {
            case 'property': return 'verified'
            case 'survey': return 'pending'
            case 'offer': return 'outline'
            case 'payment': return 'default'
            case 'system': return 'default'
            default: return 'default'
        }
    }



    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <DashboardLayout role="seller">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Notifications</h1>
                        <p className="text-gray-600 mt-1">Manage your notifications and alerts</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={() => setShowPreferences(true)}
                            className="flex items-center gap-2"
                        >
                            <Settings className="h-4 w-4" />
                            Preferences
                        </Button>
                        <Button
                            onClick={handleMarkAllAsRead}
                            disabled={unreadCount === 0}
                            className="flex items-center gap-2"
                        >
                            <Check className="h-4 w-4" />
                            Mark All as Read
                        </Button>
                    </div>
                </div>

                {/* Category Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                    {[
                        { key: 'all', label: 'All', icon: Bell },
                        { key: 'unread', label: 'Unread', icon: AlertCircle },
                        { key: 'property', label: 'Property', icon: MapPin },
                        { key: 'survey', label: 'Survey', icon: FileText },
                        { key: 'offer', label: 'Offers', icon: AlertCircle },
                        { key: 'payment', label: 'Payment', icon: DollarSign },
                        { key: 'system', label: 'System', icon: Bell }
                    ].map(({ key, label, icon: Icon }) => (
                        <Button
                            key={key}
                            variant={categoryFilter === key ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setCategoryFilter(key)}
                            className="flex items-center gap-2"
                        >
                            <Icon className="h-4 w-4" />
                            {label}
                            <Badge variant="secondary" className="ml-1">
                                {categoryCounts[key]}
                            </Badge>
                        </Button>
                    ))}
                </div>

                {/* Bulk Actions Bar */}
                {selectedNotifications.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-primary/10 border border-primary/20 rounded-lg p-4"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-primary">
                                {selectedNotifications.length} notification{selectedNotifications.length > 1 ? 's' : ''} selected
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={handleBulkMarkAsRead}
                                >
                                    <Check className="h-4 w-4 mr-1" />
                                    Mark as Read
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-red-600 hover:text-red-700"
                                    onClick={handleBulkDelete}
                                >
                                    <Trash2 className="h-4 w-4 mr-1" />
                                    Delete
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setSelectedNotifications([])}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <Bell className="h-5 w-5" />
                                    {categoryFilter === 'all' ? 'All Notifications' :
                                        categoryFilter === 'unread' ? 'Unread Notifications' :
                                            `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)} Notifications`}
                                    {categoryFilter === 'all' && (
                                        <Badge variant="outline" className="ml-2">
                                            {unreadCount} unread
                                        </Badge>
                                    )}
                                </CardTitle>
                                {filteredNotifications.length > 0 && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={handleSelectAll}
                                        className="flex items-center gap-2"
                                    >
                                        {selectedNotifications.length === filteredNotifications.length ? (
                                            <CheckSquare className="h-4 w-4" />
                                        ) : (
                                            <Square className="h-4 w-4" />
                                        )}
                                        Select All
                                    </Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {filteredNotifications.map((notification) => (
                                    <motion.div
                                        key={notification.id}
                                        className={`flex items-start p-4 rounded-xl border transition-colors ${notification.read
                                            ? 'bg-white border-gray-100'
                                            : 'bg-blue-50/50 border-blue-100'
                                            }`}
                                        whileHover={{
                                            backgroundColor: notification.read ? "#f9fafb" : "#eff6ff",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        {/* Selection Checkbox */}
                                        <button
                                            onClick={() => handleToggleSelection(notification.id)}
                                            className="mt-1 mr-3 focus:outline-none"
                                        >
                                            {selectedNotifications.includes(notification.id) ? (
                                                <CheckSquare className="h-5 w-5 text-primary" />
                                            ) : (
                                                <Square className="h-5 w-5 text-gray-400" />
                                            )}
                                        </button>

                                        <div className="mt-0.5">
                                            {getIcon(notification.type)}
                                        </div>
                                        <div className="flex-1 ml-4">
                                            <div className="flex items-center justify-between">
                                                <h3 className="font-medium text-secondary">{notification.title}</h3>
                                                <Badge variant={getBadgeVariant(notification.type)} className="capitalize">
                                                    {notification.type}
                                                </Badge>
                                            </div>
                                            <p className="text-gray-600 mt-1">{notification.message}</p>
                                            <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                                        </div>
                                        <div className="flex flex-col gap-2 ml-4">
                                            {notification.read ? (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0"
                                                    onClick={() => handleMarkAsUnread(notification.id)}
                                                    title="Mark as unread"
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            ) : (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0"
                                                    onClick={() => handleMarkAsRead(notification.id)}
                                                    title="Mark as read"
                                                >
                                                    <Check className="h-4 w-4" />
                                                </Button>
                                            )}
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => handleDeleteNotification(notification.id)}
                                                title="Delete notification"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </motion.div>
                                ))}

                                {filteredNotifications.length === 0 && (
                                    <div className="text-center py-8">
                                        <Bell className="h-12 w-12 text-gray-300 mx-auto" />
                                        <h3 className="mt-4 text-lg font-medium text-gray-900">No notifications</h3>
                                        <p className="mt-1 text-gray-500">
                                            {categoryFilter === 'all'
                                                ? "You&apos;re all caught up! Check back later for new notifications."
                                                : `No ${categoryFilter} notifications to display.`
                                            }
                                        </p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Preferences Modal */}
                <Modal open={showPreferences} onClose={() => setShowPreferences(false)}>
                    <ModalHeader>
                        <ModalTitle>Notification Preferences</ModalTitle>
                    </ModalHeader>
                    <ModalContent className="space-y-4">
                        <p className="text-sm text-gray-600">Choose which types of notifications you want to receive:</p>

                        <div className="space-y-3">
                            {[
                                { key: 'property', label: 'Property Notifications', description: 'Views, updates, and listing activities', icon: MapPin, color: 'text-green-500' },
                                { key: 'survey', label: 'Survey Notifications', description: 'Survey requests and updates', icon: FileText, color: 'text-purple-500' },
                                { key: 'offer', label: 'Offer Notifications', description: 'New offers and negotiations', icon: AlertCircle, color: 'text-blue-500' },
                                { key: 'payment', label: 'Payment Notifications', description: 'Transaction and payment updates', icon: DollarSign, color: 'text-amber-500' },
                                { key: 'system', label: 'System Notifications', description: 'Platform updates and announcements', icon: Bell, color: 'text-gray-500' }
                            ].map(({ key, label, description, icon: Icon, color }) => (
                                <Card key={key} className="cursor-pointer hover:shadow-sm transition-shadow">
                                    <CardContent className="p-4">
                                        <label className="flex items-start gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={preferences[key]}
                                                onChange={(e) => setPreferences({ ...preferences, [key]: e.target.checked })}
                                                className="mt-1 h-5 w-5 text-primary focus:ring-primary rounded"
                                            />
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <Icon className={`h-5 w-5 ${color}`} />
                                                    <h4 className="font-semibold">{label}</h4>
                                                </div>
                                                <p className="text-sm text-gray-600 mt-1">{description}</p>
                                            </div>
                                        </label>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </ModalContent>
                    <ModalFooter>
                        <Button variant="ghost" onClick={() => setShowPreferences(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSavePreferences}>
                            Save Preferences
                        </Button>
                    </ModalFooter>
                </Modal>
            </div>
        </DashboardLayout>
    )
}