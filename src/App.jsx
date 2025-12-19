import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './hooks/useAuth'
import { ToastProvider } from './context/ToastContext'
import LandingPage from './pages/LandingPage'
import PublicListings from './pages/PublicListings'
import PropertyDetails from './pages/PropertyDetails'
import LandDetails from './pages/LandDetails'
import Login from './pages/auth/Login'
import Register from './pages/RegisterPage'
import AccountSettings from './pages/settings/AccountSettings'
import AdminDashboard from './pages/admin/AdminDashboard'
import SellerDashboard from './pages/seller/SellerDashboard'
import SurveyorDashboard from './pages/surveyor/SurveyorDashboard'
import BuyerDashboard from './pages/buyer/BuyerDashboard'
import TestPage from './pages/testing/TestPage'
import SidebarTestPage from './pages/testing/SidebarTestPage'

// Admin Pages
import UserManagement from './pages/admin/UserManagement'
import LandManagement from './pages/admin/LandManagement'
import SurveyTasks from './pages/admin/SurveyTasks'
import Analytics from './pages/admin/Analytics'
import Security from './pages/admin/Security'
import Reports from './pages/admin/Reports'
import Notifications from './pages/admin/Notifications'

// Seller Pages
import MyListings from './pages/seller/MyListings'
import SurveyRequests from './pages/seller/SurveyRequests'
import SellerAnalytics from './pages/seller/Analytics'
import SellerNotifications from './pages/seller/Notifications'
import ListingDetails from './pages/seller/ListingDetails'
import EditListing from './pages/seller/EditListing'

// Surveyor Pages
import MyTasks from './pages/surveyor/MyTasks'
import Performance from './pages/surveyor/Performance'
import SurveyorNotifications from './pages/surveyor/Notifications'
import SurveyReport from './pages/surveyor/SurveyReport'
import TaskDetails from './pages/surveyor/TaskDetails'

// Buyer Pages
import ExploreLands from './pages/buyer/ExploreLands'
import MyRequests from './pages/buyer/MyRequests'
import SavedProperties from './pages/buyer/SavedProperties'
import BuyerNotifications from './pages/buyer/Notifications'
import Subscription from './pages/buyer/Subscription'

// Lawyer Pages
import LawyerDashboard from './pages/lawyer/LawyerDashboard'
import LegalTasks from './pages/lawyer/LegalTasks'

// Protected Route wrapper
function ProtectedRoute({ children, allowedRole }) {
    const { user } = useAuth()

    if (!user) {
        return <Navigate to="/login" replace />
    }

    // Handle multi-role access
    if (allowedRole) {
        // If user has roles array (multi-role)
        if (user.roles && Array.isArray(user.roles)) {
            if (!user.roles.includes(allowedRole)) {
                // Redirect to first available role dashboard
                const firstRole = user.roles[0];
                const routes = {
                    admin: '/admin',
                    buyer: '/buyer',
                    seller: '/seller',
                    surveyor: '/surveyor',
                    lawyer: '/lawyer',
                };
                return <Navigate to={routes[firstRole] || '/'} replace />;
            }
        }
        // If user has single role (backward compatibility)
        else if (user.role !== allowedRole) {
            return <Navigate to={`/${user.role}`} replace />;
        }
    }

    return children
}

function AppRoutes() {
    // const { user } = useAuth()

    return (
        <Routes>
            <Route
                path="/"
                element={<LandingPage />}
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/properties" element={<PublicListings />} />
            <Route path="/properties/:id" element={<PropertyDetails />} />
            <Route path="/lands" element={<PublicListings />} />
            <Route path="/lands/:id" element={<LandDetails />} />
            <Route path="/testing" element={<TestPage />} />
            <Route path="/testing/sidebar" element={<SidebarTestPage />} />

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/users"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <UserManagement />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/lands"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <LandManagement />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/tasks"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <SurveyTasks />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/analytics"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <Analytics />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/security"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <Security />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/reports"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <Reports />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/notifications"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <Notifications />
                    </ProtectedRoute>
                }
            />

            {/* Seller Routes */}
            <Route
                path="/seller"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <SellerDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/listings"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <MyListings />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/listings/:listingId"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <ListingDetails />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/listings/edit/:listingId"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <EditListing />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/surveys"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <SurveyRequests />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/analytics"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <SellerAnalytics />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/notifications"
                element={
                    <ProtectedRoute allowedRole="seller">
                        <SellerNotifications />
                    </ProtectedRoute>
                }
            />

            {/* Surveyor Routes */}
            <Route
                path="/surveyor"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <SurveyorDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/surveyor/tasks"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <MyTasks />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/surveyor/tasks/:taskId"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <TaskDetails />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/surveyor/tasks/:taskId/upload"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <TaskDetails />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/surveyor/reports/:taskId"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <SurveyReport />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/surveyor/analytics"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <Performance />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/surveyor/notifications"
                element={
                    <ProtectedRoute allowedRole="surveyor">
                        <SurveyorNotifications />
                    </ProtectedRoute>
                }
            />

            {/* Buyer Routes */}
            <Route
                path="/buyer"
                element={
                    <ProtectedRoute allowedRole="buyer">
                        <BuyerDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/buyer/explore"
                element={
                    <ProtectedRoute allowedRole="buyer">
                        <ExploreLands />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/buyer/requests"
                element={
                    <ProtectedRoute allowedRole="buyer">
                        <MyRequests />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/buyer/saved"
                element={
                    <ProtectedRoute allowedRole="buyer">
                        <SavedProperties />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/buyer/notifications"
                element={
                    <ProtectedRoute allowedRole="buyer">
                        <BuyerNotifications />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/buyer/upgrade"
                element={
                    <ProtectedRoute allowedRole="buyer">
                        <Subscription />
                    </ProtectedRoute>
                }
            />

            {/* Lawyer Routes */}
            <Route
                path="/lawyer"
                element={
                    <ProtectedRoute allowedRole="lawyer">
                        <LawyerDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/lawyer/tasks"
                element={
                    <ProtectedRoute allowedRole="lawyer">
                        <LegalTasks />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/lawyer/validations"
                element={
                    <ProtectedRoute allowedRole="lawyer">
                        <LawyerDashboard />
                    </ProtectedRoute>
                }
            />

            {/* Settings Route (accessible to all authenticated users) */}
            <Route
                path="/settings"
                element={
                    <ProtectedRoute>
                        <AccountSettings />
                    </ProtectedRoute>
                }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

function App() {
    return (
        <AuthProvider>
            <ToastProvider>
                <Router>
                    <AppRoutes />
                </Router>
            </ToastProvider>
        </AuthProvider>
    )
}

export default App