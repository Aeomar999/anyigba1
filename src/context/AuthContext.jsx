import { useState, useEffect } from 'react'
import { AuthContext } from './AuthContextDefinition'
// export { useAuth } from '../hooks/useAuth' // Removed re-export to satisfy Fast Refresh

// const AuthContext = createContext(null) // Removed
// useAuth moved to hooks


export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    // Check for existing user in localStorage on initial load
    useEffect(() => {
        const savedUser = localStorage.getItem('anyigba_user')
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser))
            } catch (e) {
                console.error('Failed to parse saved user', e)
            }
        }
    }, [])

    const login = (email, password, role) => {
        // Mock login - in real app this would call an API
        // Enhanced to support multi-role as per documentation
        const mockUser = {
            email,
            roles: [role], // Set role based on selection
            name: email.split('@')[0],
            // Additional fields as per documentation
            profile: {
                full_name: email.split('@')[0],
                email: email,
                phone: '+233 XX XXX XXXX',
                country: 'Ghana'
            },
            account_status: 'active',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        }

        // Special case for seller who should always have buyer role too
        if (role === 'seller') {
            mockUser.roles = ['buyer', 'seller']
            mockUser.seller_status = 'pending_approval' // As per documentation
            mockUser.can_list_properties = false
            // Add seller-specific fields
            mockUser.seller_profile = {
                entity_type: 'individual',
                region: mockUser.profile?.country || 'Ghana',
                seller_type: 'owner',
                // Additional fields will be filled during seller registration
            }
        }

        setUser(mockUser)
        localStorage.setItem('anyigba_user', JSON.stringify(mockUser))
        return mockUser
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('anyigba_user')
    }

    // Function to upgrade buyer to seller
    const upgradeToSeller = (sellerData = {}) => {
        if (!user || !user.roles.includes('buyer')) return null

        // Check if user is already a seller
        if (user.roles.includes('seller')) return user

        const updatedUser = {
            ...user,
            roles: [...user.roles, 'seller'],
            seller_status: 'pending_approval',
            can_list_properties: false,
            // Add seller-specific fields
            seller_profile: {
                entity_type: sellerData.entity_type || 'individual',
                region: sellerData.region || user.profile?.country || 'Ghana',
                seller_type: sellerData.seller_type || 'owner',
                business_name: sellerData.business_name || null,
                // Additional fields for identity verification
                id_type: null,
                id_number: null,
                id_expiry: null,
                tax_id: null,
                address_proof_url: null,
                verification_status: 'pending',
                // Additional fields will be filled during seller registration
                ...sellerData
            }
        }

        setUser(updatedUser)
        localStorage.setItem('anyigba_user', JSON.stringify(updatedUser))
        return updatedUser
    }

    // Function to downgrade seller to buyer only
    const downgradeFromSeller = () => {
        if (!user || !user.roles.includes('seller')) return null

        // Ensure buyer role is preserved
        const updatedRoles = ['buyer', ...user.roles.filter(role => role !== 'seller' && role !== 'buyer')]

        const updatedUser = {
            ...user,
            roles: updatedRoles,
            seller_status: undefined,
            can_list_properties: undefined,
            seller_profile: undefined
        }

        setUser(updatedUser)
        localStorage.setItem('anyigba_user', JSON.stringify(updatedUser))
        return updatedUser
    }

    // Function to check if user has a specific role
    const hasRole = (role) => {
        return user && user.roles && user.roles.includes(role)
    }

    // Function to check if user can be downgraded (must have at least buyer role)
    const canDowngrade = () => {
        // Must have seller role and at least one other role (buyer)
        return user && user.roles && user.roles.includes('seller') && user.roles.length > 1
    }

    // Function to check if user can delete account (must only have buyer role)
    const canDeleteAccount = () => {
        // Can only delete account if user has only buyer role
        return user && user.roles && user.roles.length === 1 && user.roles.includes('buyer')
    }

    // For development/testing purposes, allow setting a default user
    const setDefaultUser = (role = 'admin') => {
        // Enhanced to support multi-role as per documentation
        const defaultUsers = {
            admin: {
                email: 'admin@anyigba.com',
                roles: ['admin'],
                name: 'Admin',
                profile: {
                    full_name: 'Admin User',
                    email: 'admin@anyigba.com',
                    phone: '+233 XX XXX XXXX',
                    country: 'Ghana'
                },
                account_status: 'active'
            },
            buyer: {
                email: 'buyer@anyigba.com',
                roles: ['buyer'],
                name: 'Buyer',
                profile: {
                    full_name: 'Buyer User',
                    email: 'buyer@anyigba.com',
                    phone: '+233 XX XXX XXXX',
                    country: 'Ghana'
                },
                account_status: 'active'
            },
            seller: {
                email: 'seller@anyigba.com',
                roles: ['buyer', 'seller'],
                name: 'Seller',
                profile: {
                    full_name: 'Seller User',
                    email: 'seller@anyigba.com',
                    phone: '+233 XX XXX XXXX',
                    country: 'Ghana',
                    region: 'Greater Accra'
                },
                seller_status: 'approved',
                can_list_properties: true,
                account_status: 'active',
                seller_profile: {
                    entity_type: 'individual',
                    region: 'Greater Accra',
                    seller_type: 'owner'
                }
            },
            surveyor: {
                email: 'surveyor@anyigba.com',
                roles: ['surveyor'],
                name: 'Surveyor',
                profile: {
                    full_name: 'Surveyor User',
                    email: 'surveyor@anyigba.com',
                    phone: '+233 XX XXX XXXX',
                    country: 'Ghana'
                },
                account_status: 'active'
            },
            lawyer: {
                email: 'lawyer@anyigba.com',
                roles: ['lawyer'],
                name: 'Lawyer',
                profile: {
                    full_name: 'Lawyer User',
                    email: 'lawyer@anyigba.com',
                    phone: '+233 XX XXX XXXX',
                    country: 'Ghana'
                },
                account_status: 'active'
            }
        }

        const user = defaultUsers[role] || defaultUsers.admin
        setUser(user)
        localStorage.setItem('anyigba_user', JSON.stringify(user))
        return user
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, setDefaultUser, upgradeToSeller, downgradeFromSeller, hasRole, canDowngrade, canDeleteAccount }}>
            {children}
        </AuthContext.Provider>
    )
}