import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../layouts/DashboardLayout'
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../../components/ui/Modal'
import {
    User,
    Shield,
    ArrowUpCircle,
    Lock,
    Bell,
    Moon,
    Sun,
    Eye,
    EyeOff,
    Trash2,
    AlertTriangle,
    Check,
    Clock,

} from 'lucide-react'

export default function AccountSettings() {
    const { user, upgradeToSeller, downgradeFromSeller, hasRole, canDowngrade, canDeleteAccount } = useAuth()
    const navigate = useNavigate()
    const [showUpgradeModal, setShowUpgradeModal] = useState(false)
    const [showDowngradeModal, setShowDowngradeModal] = useState(false)
    const [showPasswordModal, setShowPasswordModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Profile form state
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        country: 'Ghana'
    })

    // Password form state
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    // Notification preferences
    const [notifications, setNotifications] = useState({
        email: {
            newListings: true,
            priceChanges: true,
            surveyUpdates: true,
            systemUpdates: false,
            marketing: false
        },
        push: {
            newListings: false,
            priceChanges: true,
            surveyUpdates: true,
            systemUpdates: true,
            marketing: false
        }
    })

    // Theme preferences
    const [theme, setTheme] = useState('light')

    // Privacy settings
    const [privacy, setPrivacy] = useState({
        profileVisible: true,
        showEmail: false,
        showPhone: false,
        allowMessages: true
    })

    const handleProfileUpdate = (e) => {
        e.preventDefault()
        console.log('Updating profile:', profileData)
        alert('Profile updated successfully!')
    }

    const handlePasswordChange = (e) => {
        e.preventDefault()

        // Validation
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('New passwords do not match!')
            return
        }

        if (passwordData.newPassword.length < 8) {
            alert('Password must be at least 8 characters!')
            return
        }

        console.log('Changing password')
        alert('Password changed successfully!')
        setShowPasswordModal(false)
        setPasswordData({
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
        })
    }

    const handleNotificationChange = (type, key) => {
        setNotifications(prev => ({
            ...prev,
            [type]: {
                ...prev[type],
                [key]: !prev[type][key]
            }
        }))
    }

    const handlePrivacyChange = (key) => {
        setPrivacy(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }

    const handleThemeToggle = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
        // In a real app, this would update the global theme context
        console.log('Theme changed to:', newTheme)
    }

    const handleRoleUpgrade = () => {
        setShowUpgradeModal(true)
    }

    const confirmRoleUpgrade = () => {
        const updatedUser = upgradeToSeller()
        if (updatedUser) {
            alert('Role upgrade to Seller initiated! You will need to complete the seller registration process and await admin approval.')
            setShowUpgradeModal(false)
            // Refresh the page to update the UI
            window.location.reload()
        } else {
            alert('Failed to upgrade role. Please try again.')
        }
    }

    const handleRoleDowngrade = () => {
        if (canDowngrade()) {
            setShowDowngradeModal(true)
        } else {
            alert('You cannot downgrade your role. You must maintain at least the buyer role.')
        }
    }

    const handleDeleteAccount = () => {
        if (canDeleteAccount()) {
            setShowDeleteModal(true)
        } else {
            alert('You must remove all roles except buyer before deleting your account.')
        }
    }

    const confirmRoleDowngrade = () => {
        const updatedUser = downgradeFromSeller()
        if (updatedUser) {
            alert('Seller role successfully removed. You now have buyer access only.')
            setShowDowngradeModal(false)
            // Refresh the page to update the UI
            window.location.reload()
        } else {
            alert('Failed to downgrade role. Please try again.')
        }
    }

    const getRoleUpgradeInfo = () => {
        // Check if user has buyer role and can upgrade to seller
        if (hasRole('buyer') && !hasRole('seller')) {
            return {
                canUpgrade: true,
                newRole: 'Seller',
                benefits: [
                    'List properties for sale',
                    'Request professional land surveys',
                    'Track buyer interest and requests',
                    'Access seller analytics dashboard',
                ],
                requirements: [
                    'Identity verification required',
                    'Admin approval (24-48 hours)',
                    'Document upload mandatory',
                ],
            }
        }
        // Check if user has seller role and can downgrade
        else if (hasRole('seller')) {
            return {
                canUpgrade: false,
                canDowngrade: true,
                currentRole: 'Seller',
                downgradeRole: 'Buyer',
                benefits: [
                    'Browse all verified listings',
                    'Submit purchase requests',
                    'Save favorite properties',
                    'Access buyer dashboard',
                ],
                warnings: [
                    'You will no longer be able to list properties',
                    'Your existing listings will be unpublished',
                    'You will lose access to seller dashboard',
                ],
            }
        }
        return { canUpgrade: false, canDowngrade: false }
    }

    const roleInfo = getRoleUpgradeInfo()

    // Get seller status info for display
    const getSellerStatusInfo = () => {
        if (hasRole('seller')) {
            const status = user?.seller_status || 'pending_approval'
            const statusConfig = {
                pending_approval: {
                    label: 'Pending Approval',
                    color: 'bg-amber-100 text-amber-800',
                    icon: <Clock className="h-4 w-4" />
                },
                approved: {
                    label: 'Approved',
                    color: 'bg-green-100 text-green-800',
                    icon: <Check className="h-4 w-4" />
                },
                rejected: {
                    label: 'Rejected',
                    color: 'bg-red-100 text-red-800',
                    icon: <AlertTriangle className="h-4 w-4" />
                },
                suspended: {
                    label: 'Suspended',
                    color: 'bg-gray-100 text-gray-800',
                    icon: <AlertTriangle className="h-4 w-4" />
                }
            }

            return statusConfig[status] || statusConfig.pending_approval
        }
        return null
    }

    const sellerStatusInfo = getSellerStatusInfo()

    return (
        <DashboardLayout role={user?.role}>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-secondary">Account Settings</h1>
                    <p className="text-gray-600">Manage your profile and account preferences</p>
                </div>

                {/* Profile Information */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5 text-primary" />
                            <CardTitle>Profile Information</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleProfileUpdate} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                                    <Input
                                        value={profileData.name}
                                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                        placeholder="Your full name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email *</label>
                                    <Input
                                        type="email"
                                        value={profileData.email}
                                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                                    <Input
                                        type="tel"
                                        value={profileData.phone}
                                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                        placeholder="+233 XX XXX XXXX"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">City</label>
                                    <Input
                                        value={profileData.city}
                                        onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                                        placeholder="Accra"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Address</label>
                                <Input
                                    value={profileData.address}
                                    onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                                    placeholder="Street address"
                                />
                            </div>

                            <div className="flex gap-2">
                                <Button type="submit">Save Changes</Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowPasswordModal(true)}
                                >
                                    <Lock className="h-4 w-4 mr-2" />
                                    Change Password
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Notification Preferences */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Bell className="w-5 h-5 text-primary" />
                            <CardTitle>Notification Preferences</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {/* Email Notifications */}
                            <div>
                                <h3 className="font-semibold mb-3">Email Notifications</h3>
                                <div className="space-y-2">
                                    {Object.entries(notifications.email).map(([key, value]) => (
                                        <label key={key} className="flex items-center justify-between cursor-pointer">
                                            <span className="text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                            <input
                                                type="checkbox"
                                                checked={value}
                                                onChange={() => handleNotificationChange('email', key)}
                                                className="h-5 w-5 text-primary rounded focus:ring-primary"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Push Notifications */}
                            <div>
                                <h3 className="font-semibold mb-3">Push Notifications</h3>
                                <div className="space-y-2">
                                    {Object.entries(notifications.push).map(([key, value]) => (
                                        <label key={key} className="flex items-center justify-between cursor-pointer">
                                            <span className="text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                            <input
                                                type="checkbox"
                                                checked={value}
                                                onChange={() => handleNotificationChange('push', key)}
                                                className="h-5 w-5 text-primary rounded focus:ring-primary"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Theme & Display */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            {theme === 'light' ?
                                <Sun className="w-5 h-5 text-primary" /> :
                                <Moon className="w-5 h-5 text-primary" />
                            }
                            <CardTitle>Theme & Display</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Dark Mode</p>
                                <p className="text-sm text-gray-600">Switch between light and dark themes</p>
                            </div>
                            <Button
                                variant="outline"
                                onClick={handleThemeToggle}
                                className="flex items-center gap-2"
                            >
                                {theme === 'light' ? (
                                    <><Moon className="h-4 w-4" /> Enable Dark Mode</>
                                ) : (
                                    <><Sun className="h-4 w-4" /> Enable Light Mode</>
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Privacy Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Eye className="w-5 h-5 text-primary" />
                            <CardTitle>Privacy Settings</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <label className="flex items-center justify-between cursor-pointer">
                                <div>
                                    <p className="font-medium">Public Profile</p>
                                    <p className="text-sm text-gray-600">Make your profile visible to other users</p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={privacy.profileVisible}
                                    onChange={() => handlePrivacyChange('profileVisible')}
                                    className="h-5 w-5 text-primary rounded focus:ring-primary"
                                />
                            </label>

                            <label className="flex items-center justify-between cursor-pointer">
                                <div>
                                    <p className="font-medium">Show Email</p>
                                    <p className="text-sm text-gray-600">Display email on your public profile</p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={privacy.showEmail}
                                    onChange={() => handlePrivacyChange('showEmail')}
                                    className="h-5 w-5 text-primary rounded focus:ring-primary"
                                />
                            </label>

                            <label className="flex items-center justify-between cursor-pointer">
                                <div>
                                    <p className="font-medium">Show Phone</p>
                                    <p className="text-sm text-gray-600">Display phone number on your public profile</p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={privacy.showPhone}
                                    onChange={() => handlePrivacyChange('showPhone')}
                                    className="h-5 w-5 text-primary rounded focus:ring-primary"
                                />
                            </label>

                            <label className="flex items-center justify-between cursor-pointer">
                                <div>
                                    <p className="font-medium">Allow Messages</p>
                                    <p className="text-sm text-gray-600">Receive messages from other users</p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={privacy.allowMessages}
                                    onChange={() => handlePrivacyChange('allowMessages')}
                                    className="h-5 w-5 text-primary rounded focus:ring-primary"
                                />
                            </label>
                        </div>
                    </CardContent>
                </Card>

                {/* Role Management */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-primary" />
                            <CardTitle>Role Management</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Current Roles</label>
                            <div className="flex flex-wrap gap-2">
                                {user?.roles?.map((role, index) => (
                                    <Badge key={index} variant="approved" className="text-lg px-4 py-2">
                                        {role.toUpperCase()}
                                    </Badge>
                                ))}
                            </div>

                            {hasRole('seller') && sellerStatusInfo && (
                                <div className="mt-4">
                                    <label className="block text-sm font-medium mb-2">Seller Status</label>
                                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${sellerStatusInfo.color}`}>
                                        {sellerStatusInfo.icon}
                                        {sellerStatusInfo.label}
                                    </div>

                                    {user?.seller_status === 'rejected' && user?.seller_profile?.rejection_reason && (
                                        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                                            <p className="text-sm text-red-800 font-medium">Rejection Reason:</p>
                                            <p className="text-sm text-red-700 mt-1">{user.seller_profile.rejection_reason}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {roleInfo.canUpgrade && (
                            <div className="border-t pt-4 mt-4">
                                <div className="flex items-start gap-3 mb-4">
                                    <ArrowUpCircle className="w-6 h-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            Upgrade to {roleInfo.newRole}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            Expand your capabilities by adding {roleInfo.newRole} access
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-neutral p-4 rounded-lg mb-4">
                                    <h4 className="font-medium mb-2">Benefits:</h4>
                                    <ul className="space-y-1">
                                        {roleInfo.benefits.map((benefit, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm">
                                                <span className="text-primary">✓</span>
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg mb-4">
                                    <h4 className="font-medium mb-2 text-amber-800">Requirements:</h4>
                                    <ul className="space-y-1">
                                        {roleInfo.requirements.map((req, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm text-amber-700">
                                                <span>•</span>
                                                <span>{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Button
                                    onClick={handleRoleUpgrade}
                                    className="w-full"
                                >
                                    Upgrade to {roleInfo.newRole}
                                </Button>
                            </div>
                        )}

                        {roleInfo.canDowngrade && (
                            <div className="border-t pt-4 mt-4">
                                <div className="flex items-start gap-3 mb-4">
                                    <ArrowUpCircle className="w-6 h-6 text-primary mt-1 rotate-180" />
                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            Downgrade from {roleInfo.currentRole}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            Remove {roleInfo.currentRole} access and keep {roleInfo.downgradeRole} role only
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-neutral p-4 rounded-lg mb-4">
                                    <h4 className="font-medium mb-2">What you&apos;ll keep:</h4>
                                    <ul className="space-y-1">
                                        {roleInfo.benefits.map((benefit, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm">
                                                <span className="text-primary">✓</span>
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-4">
                                    <h4 className="font-medium mb-2 text-red-800">Important Warnings:</h4>
                                    <ul className="space-y-1">
                                        {roleInfo.warnings.map((warning, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm text-red-700">
                                                <span>⚠️</span>
                                                <span>{warning}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Button
                                    onClick={handleRoleDowngrade}
                                    className="w-full bg-red-600 hover:bg-red-700"
                                >
                                    Remove {roleInfo.currentRole} Role
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Role-Based Permissions */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-primary" />
                            <CardTitle>Role-Based Permissions</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {user?.roles?.includes('buyer') && (
                                <div className="border-b pb-4">
                                    <h3 className="font-semibold text-lg mb-2">Buyer Permissions</h3>
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Browse all verified property listings</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Save properties to personal collection</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Create saved searches with automatic alerts</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Send inquiries/offers to property sellers</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Access buyer dashboard with analytics</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {user?.roles?.includes('seller') && (
                                <div className="border-b pb-4">
                                    <h3 className="font-semibold text-lg mb-2">Seller Permissions</h3>
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Create and manage property listings</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Upload property documents for verification</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Request professional property surveys</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Manage buyer inquiries and offers</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Access seller dashboard with performance analytics</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>View property listings of other sellers</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {user?.roles?.includes('admin') && (
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Admin Permissions</h3>
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Manage all user accounts and roles</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Verify property documents and listings</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Assign survey tasks to professionals</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Access comprehensive analytics dashboard</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500">✓</span>
                                            <span>Generate system reports and audits</span>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Danger Zone */}
                <Card className="border-red-200">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-600" />
                            <CardTitle className="text-red-600">Danger Zone</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold mb-2">Delete Account</h3>
                                <p className="text-sm text-gray-600 mb-3">
                                    Once you delete your account, there is no going back. Please be certain.
                                </p>
                                <Button
                                    variant="outline"
                                    className="border-red-300 text-red-600 hover:bg-red-50"
                                    onClick={handleDeleteAccount}
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete Account
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Password Change Modal */}
            <Modal open={showPasswordModal} onClose={() => setShowPasswordModal(false)}>
                <ModalHeader>
                    <ModalTitle>Change Password</ModalTitle>
                </ModalHeader>
                <ModalContent>
                    <form onSubmit={handlePasswordChange} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Current Password *</label>
                            <div className="relative">
                                <Input
                                    type={showCurrentPassword ? "text" : "password"}
                                    value={passwordData.currentPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                    placeholder="Enter current password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">New Password *</label>
                            <div className="relative">
                                <Input
                                    type={showNewPassword ? "text" : "password"}
                                    value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                    placeholder="Enter new password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Confirm New Password *</label>
                            <div className="relative">
                                <Input
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={passwordData.confirmPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                    placeholder="Confirm new password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                    </form>
                </ModalContent>
                <ModalFooter>
                    <Button variant="ghost" onClick={() => setShowPasswordModal(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handlePasswordChange}>
                        <Check className="h-4 w-4 mr-2" />
                        Change Password
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Role Upgrade Confirmation Modal */}
            <Modal open={showUpgradeModal} onClose={() => setShowUpgradeModal(false)}>
                <ModalHeader>
                    <ModalTitle>Become a Seller</ModalTitle>
                </ModalHeader>
                <ModalContent>
                    <div className="space-y-4">
                        <p>
                            You are about to upgrade your account to <span className="font-semibold text-primary">Seller</span> role.
                        </p>

                        <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                            <p className="text-sm text-amber-800">
                                <strong>Important:</strong> Seller accounts require admin verification.
                                You&apos;ll need to complete the seller registration process including:
                            </p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-amber-800">
                                <li>Identity verification with government-issued ID</li>
                                <li>Proof of address</li>
                                <li>Seller type declaration (owner or delegate)</li>
                                <li>Document upload for properties you wish to list</li>
                            </ul>
                            <p className="text-sm text-amber-800 mt-2">
                                The approval process typically takes 24-48 hours.
                            </p>
                        </div>

                        <p className="text-sm text-gray-600">
                            After upgrading, you&apos;ll have access to seller-specific features while maintaining your buyer access.
                        </p>
                    </div>
                </ModalContent>
                <ModalFooter>
                    <Button variant="ghost" onClick={() => setShowUpgradeModal(false)}>
                        Cancel
                    </Button>
                    <Button onClick={confirmRoleUpgrade}>
                        Confirm Upgrade
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Role Downgrade Confirmation Modal */}
            <Modal open={showDowngradeModal} onClose={() => setShowDowngradeModal(false)}>
                <ModalHeader>
                    <ModalTitle className="text-red-600">Remove Seller Role</ModalTitle>
                </ModalHeader>
                <ModalContent>
                    <div className="space-y-4">
                        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                            <p className="text-red-800 font-semibold flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5" />
                                Warning: This action cannot be undone!
                            </p>
                        </div>

                        <p className="text-gray-700">
                            You are about to remove your <span className="font-semibold text-red-600">Seller</span> role.
                        </p>

                        <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                            <h4 className="font-medium mb-2 text-amber-800">What will happen:</h4>
                            <ul className="space-y-2 text-sm text-amber-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    <span>You will no longer be able to list new properties</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    <span>Your existing property listings will be unpublished</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    <span>You will lose access to the seller dashboard</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    <span>You will retain all buyer features and data</span>
                                </li>
                            </ul>
                        </div>

                        <p className="text-sm text-gray-600">
                            Are you absolutely sure you want to proceed?
                        </p>
                    </div>
                </ModalContent>
                <ModalFooter>
                    <Button variant="ghost" onClick={() => setShowDowngradeModal(false)}>
                        Cancel
                    </Button>
                    <Button
                        className="bg-red-600 hover:bg-red-700"
                        onClick={confirmRoleDowngrade}
                    >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Yes, Remove Seller Role
                    </Button>
                </ModalFooter>
            </Modal>

            {/* Delete Account Confirmation Modal */}
            <Modal open={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
                <ModalHeader>
                    <ModalTitle className="text-red-600">Delete Account</ModalTitle>
                </ModalHeader>
                <ModalContent>
                    <div className="space-y-4">
                        {!canDeleteAccount() ? (
                            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                                <p className="text-red-800 font-semibold flex items-center gap-2">
                                    <AlertTriangle className="h-5 w-5" />
                                    Account Deletion Restricted
                                </p>
                                <p className="text-sm text-red-700 mt-2">
                                    You must remove all roles except buyer before deleting your account.
                                    Please downgrade your seller role first.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                                    <p className="text-red-800 font-semibold flex items-center gap-2">
                                        <AlertTriangle className="h-5 w-5" />
                                        Warning: This action cannot be undone!
                                    </p>
                                </div>

                                <p className="text-gray-700">
                                    Deleting your account will permanently remove:
                                </p>

                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500">•</span>
                                        <span>All your profile information</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500">•</span>
                                        <span>Your property listings and saved properties</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500">•</span>
                                        <span>Survey requests and reports</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500">•</span>
                                        <span>All messages and notifications</span>
                                    </li>
                                </ul>

                                <p className="text-sm text-gray-600">
                                    Are you absolutely sure you want to proceed?
                                </p>
                            </>
                        )}
                    </div>
                </ModalContent>
                <ModalFooter>
                    <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    {canDeleteAccount() && (
                        <Button
                            variant="outline"
                            className="border-red-300 text-red-600 hover:bg-red-50"
                            onClick={() => {
                                console.log('Account deletion requested')
                                alert('Account deletion request submitted. You will receive a confirmation email.')
                                setShowDeleteModal(false)
                                // In a real app, this would logout and redirect
                                navigate('/login')
                            }}
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Yes, Delete My Account
                        </Button>
                    )}
                </ModalFooter>
            </Modal>
        </DashboardLayout>
    )
}
