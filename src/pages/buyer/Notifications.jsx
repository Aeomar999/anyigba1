import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import {
    Bell,
    Check,
    X,
    Trash2,

    MapPin,
    FileText,
    AlertCircle,
    Heart
} from 'lucide-react'

export default function Notifications() {
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'property', title: 'New Property Match', message: 'We found a property that matches your criteria', time: '2 mins ago', read: false },
        { id: 2, type: 'favorite', title: 'Price Drop', message: 'Price dropped on property you saved: Residential Plot in Kumasi', time: '1 hour ago', read: false },
        { id: 3, type: 'request', title: 'Request Approved', message: 'Your request for Agricultural Land in Tamale has been approved', time: '3 hours ago', read: true },
        { id: 4, type: 'survey', title: 'Survey Scheduled', message: 'Survey for your request has been scheduled', time: '1 day ago', read: true },
        { id: 5, type: 'system', title: 'Profile Update', message: 'Your profile has been successfully updated', time: '2 days ago', read: true },
    ])

    const unreadCount = notifications.filter(n => !n.read).length

    const handleMarkAsRead = (id) => {
        setNotifications(notifications.map(notification =>
            notification.id === id ? { ...notification, read: true } : notification
        ))
        console.log('Mark as read:', id)
    }

    const handleMarkAsUnread = (id) => {
        setNotifications(notifications.map(notification =>
            notification.id === id ? { ...notification, read: false } : notification
        ))
        console.log('Mark as unread:', id)
    }

    const handleDeleteNotification = (id) => {
        setNotifications(notifications.filter(notification => notification.id !== id))
        console.log('Delete notification:', id)
    }

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(notification => ({ ...notification, read: true })))
        console.log('Mark all as read')
    }

    const getIcon = (type) => {
        switch (type) {
            case 'property': return <MapPin className="h-5 w-5 text-green-500" />
            case 'favorite': return <Heart className="h-5 w-5 text-red-500" />
            case 'request': return <FileText className="h-5 w-5 text-purple-500" />
            case 'survey': return <AlertCircle className="h-5 w-5 text-amber-500" />
            case 'system': return <AlertCircle className="h-5 w-5 text-gray-500" />
            default: return <Bell className="h-5 w-5 text-gray-500" />
        }
    }

    const getBadgeVariant = (type) => {
        switch (type) {
            case 'property': return 'verified'
            case 'favorite': return 'rejected'
            case 'request': return 'pending'
            case 'survey': return 'outline'
            case 'system': return 'default'
            default: return 'default'
        }
    }



    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <DashboardLayout role="buyer">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">Notifications</h1>
                        <p className="text-gray-600 mt-1">Manage your notifications and alerts</p>
                    </div>
                    <Button
                        onClick={handleMarkAllAsRead}
                        disabled={unreadCount === 0}
                        className="flex items-center gap-2"
                    >
                        <Check className="h-4 w-4" />
                        Mark All as Read
                    </Button>
                </div>

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Bell className="h-5 w-5" />
                                Recent Notifications
                                <Badge variant="outline" className="ml-2">
                                    {unreadCount} unread
                                </Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {notifications.map((notification) => (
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

                                {notifications.length === 0 && (
                                    <div className="text-center py-8">
                                        <Bell className="h-12 w-12 text-gray-300 mx-auto" />
                                        <h3 className="mt-4 text-lg font-medium text-gray-900">No notifications</h3>
                                        <p className="mt-1 text-gray-500">You&apos;re all caught up! Check back later for new notifications.</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </DashboardLayout>
    )
}