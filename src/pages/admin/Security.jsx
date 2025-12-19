import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import {
    Shield,
    Eye,
    EyeOff,
    Lock,
    Activity,
} from 'lucide-react'
import { getStatusVariant } from '../../utils/statusUtils'

export default function Security() {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Mock data for security events
    const securityEvents = [
        { id: 1, event: 'Login Attempt', user: 'Admin User', ip: '192.168.1.100', location: 'Accra, Ghana', time: '2023-06-15 09:30:22', status: 'success' },
        { id: 2, event: 'Password Change', user: 'Admin User', ip: '192.168.1.100', location: 'Accra, Ghana', time: '2023-06-14 14:15:45', status: 'success' },
        { id: 3, event: 'Failed Login', user: 'Unknown', ip: '203.0.113.45', location: 'Unknown', time: '2023-06-14 03:22:18', status: 'failed' },
        { id: 4, event: 'Login Attempt', user: 'Admin User', ip: '192.168.1.100', location: 'Accra, Ghana', time: '2023-06-13 08:45:33', status: 'success' },
        { id: 5, event: 'Profile Update', user: 'Admin User', ip: '192.168.1.100', location: 'Accra, Ghana', time: '2023-06-12 16:20:11', status: 'success' },
    ]

    const handleSavePassword = () => {
        console.log('Save password clicked')
        alert('Password change functionality would be implemented here')
    }

    const handleEnable2FA = () => {
        console.log('Enable 2FA clicked')
        alert('Two-factor authentication setup would be implemented here')
    }



    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <DashboardLayout role="admin">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-secondary">Security Settings</h1>
                    <p className="text-gray-600 mt-1">Manage your account security and view security events</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Lock className="h-5 w-5" />
                                    Change Password
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Current Password</label>
                                    <div className="relative">
                                        <Input
                                            type={showCurrentPassword ? "text" : "password"}
                                            placeholder="Enter current password"
                                        />
                                        <button
                                            type="button"
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        >
                                            {showCurrentPassword ? (
                                                <EyeOff className="h-4 w-4 text-gray-500" />
                                            ) : (
                                                <Eye className="h-4 w-4 text-gray-500" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">New Password</label>
                                    <div className="relative">
                                        <Input
                                            type={showNewPassword ? "text" : "password"}
                                            placeholder="Enter new password"
                                        />
                                        <button
                                            type="button"
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                        >
                                            {showNewPassword ? (
                                                <EyeOff className="h-4 w-4 text-gray-500" />
                                            ) : (
                                                <Eye className="h-4 w-4 text-gray-500" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Confirm New Password</label>
                                    <div className="relative">
                                        <Input
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="Confirm new password"
                                        />
                                        <button
                                            type="button"
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-4 w-4 text-gray-500" />
                                            ) : (
                                                <Eye className="h-4 w-4 text-gray-500" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <Button onClick={handleSavePassword} className="w-full mt-4">
                                    Save Password
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Shield className="h-5 w-5" />
                                    Two-Factor Authentication
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-4">
                                    <div>
                                        <p className="font-medium text-secondary">Two-Factor Authentication</p>
                                        <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                                    </div>
                                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                                        Not Enabled
                                    </Badge>
                                </div>
                                <Button onClick={handleEnable2FA} className="w-full">
                                    Enable 2FA
                                </Button>
                                <p className="text-xs text-gray-500 mt-2 text-center">
                                    We recommend enabling two-factor authentication for enhanced security
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5" />
                                Security Events
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Event</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">IP Address</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Time</th>
                                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {securityEvents.map((event) => (
                                            <motion.tr
                                                key={event.id}
                                                className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                                                whileHover={{
                                                    backgroundColor: "#f9fafb",
                                                    transition: { duration: 0.2 }
                                                }}
                                            >
                                                <td className="py-3 px-4">
                                                    <div className="font-medium text-secondary">{event.event}</div>
                                                </td>
                                                <td className="py-3 px-4 text-gray-600">{event.user}</td>
                                                <td className="py-3 px-4 text-gray-600 font-mono">{event.ip}</td>
                                                <td className="py-3 px-4 text-gray-600">{event.location}</td>
                                                <td className="py-3 px-4 text-gray-600">{event.time}</td>
                                                <td className="py-3 px-4">
                                                    <Badge
                                                        variant={getStatusVariant(event.status)}
                                                        className="capitalize"
                                                    >
                                                        {event.status}
                                                    </Badge>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </DashboardLayout>
    )
}