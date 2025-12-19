import { useState, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import {
    Home,
    Users,
    MapPin,
    ClipboardList,
    Bell,
    Settings,
    LogOut,
    BarChart3,
    Shield,
    FileText,
    Search,
    Plus,
    Filter,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth'; // Also updating useAuth
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

import { useSidebar } from '../../hooks/useSidebar';


const menuItems = {
    admin: [
        { icon: Home, label: 'Dashboard', path: '/admin' },
        { icon: Users, label: 'User Management', path: '/admin/users' },
        { icon: MapPin, label: 'Land Management', path: '/admin/lands' },
        { icon: ClipboardList, label: 'Survey Tasks', path: '/admin/tasks' },
        { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
        { icon: Shield, label: 'Security', path: '/admin/security' },
        { icon: FileText, label: 'Reports', path: '/admin/reports' },
        { icon: Bell, label: 'Notifications', path: '/admin/notifications' },
    ],
    seller: [
        { icon: Home, label: 'Dashboard', path: '/seller' },
        {
            icon: MapPin,
            label: 'My Listings',
            path: '/seller/listings',
            subItems: [
                { label: 'Add New Listing', path: '/seller/listings/new' },
                { label: 'Active Listings', path: '/seller/listings?status=active' },
                { label: 'Archived Listings', path: '/seller/listings?status=archived' }
            ]
        },
        {
            icon: ClipboardList,
            label: 'Survey Requests',
            path: '/seller/surveys',
            subItems: [
                { label: 'Request New Survey', path: '/seller/surveys/new' },
                { label: 'Survey History', path: '/seller/surveys/history' }
            ]
        },
        { icon: BarChart3, label: 'Analytics', path: '/seller/analytics' },
        { icon: Bell, label: 'Notifications', path: '/seller/notifications' },
    ],
    surveyor: [
        { icon: Home, label: 'Dashboard', path: '/surveyor' },
        {
            icon: ClipboardList,
            label: 'My Tasks',
            path: '/surveyor/tasks',
            subItems: [
                { label: 'New Tasks', path: '/surveyor/tasks?status=new' },
                { label: 'In Progress', path: '/surveyor/tasks?status=in-progress' },
                { label: 'Completed Tasks', path: '/surveyor/tasks?status=completed' },
                { label: 'Task Archive', path: '/surveyor/tasks/archive' }
            ]
        },
        {
            icon: FileText,
            label: 'Upload Center',
            path: '/surveyor/upload',
            subItems: [
                { label: 'Images', path: '/surveyor/upload/images' },
                { label: 'Site Plans', path: '/surveyor/upload/site-plans' },
                { label: 'Settlement Plans', path: '/surveyor/upload/settlement-plans' }
            ]
        },
        { icon: BarChart3, label: 'Performance', path: '/surveyor/analytics' },
        { icon: Bell, label: 'Notifications', path: '/surveyor/notifications' },
    ],
    buyer: [
        { icon: Home, label: 'Dashboard', path: '/buyer' },
        {
            icon: MapPin,
            label: 'Explore Lands',
            path: '/buyer/explore',
            subItems: [
                { label: 'All Listings', path: '/buyer/explore/all' },
                { label: 'Filter & Search', path: '/buyer/explore/search' },
                { label: 'Saved Searches', path: '/buyer/explore/saved' }
            ]
        },
        {
            icon: ClipboardList,
            label: 'My Requests',
            path: '/buyer/requests',
            subItems: [
                { label: 'Purchase Requests', path: '/buyer/requests/purchase' },
                { label: 'Request History', path: '/buyer/requests/history' }
            ]
        },
        { icon: BarChart3, label: 'Saved Properties', path: '/buyer/saved' },
        { icon: Bell, label: 'Notifications', path: '/buyer/notifications' },
    ],
    lawyer: [
        { icon: Home, label: 'Dashboard', path: '/lawyer' },
        { icon: FileText, label: 'Legal Tasks', path: '/lawyer/tasks' },
        { icon: Shield, label: 'Validations', path: '/lawyer/validations' },
        { icon: Bell, label: 'Notifications', path: '/lawyer/notifications' },
    ],
};

const quickActions = {
    admin: [
        { icon: Plus, label: 'Add User', action: 'add-user' },
        { icon: Filter, label: 'Generate Report', action: 'generate-report' },
        { icon: Search, label: 'Audit Logs', action: 'audit-logs' },
    ],
    seller: [
        { icon: Plus, label: 'New Listing', action: 'new-listing' },
        { icon: Filter, label: 'View Offers', action: 'view-offers' },
    ],
    surveyor: [
        { icon: Plus, label: 'New Survey', action: 'new-survey' },
        { icon: Filter, label: 'My Schedule', action: 'schedule' },
    ],
    buyer: [
        { icon: Plus, label: 'Search Lands', action: 'search-lands' },
        { icon: Filter, label: 'Saved Searches', action: 'saved-searches' },
    ],
    lawyer: [
        { icon: Shield, label: 'Validate Doc', action: 'validate' },
        { icon: FileText, label: 'Legal Review', action: 'review' },
    ],
};

const CollapsibleSidebar = ({ role }) => {
    const { isExpanded, setIsExpanded } = useSidebar();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [openSubmenus, setOpenSubmenus] = useState({});

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const toggleSubmenu = (index) => {
        setOpenSubmenus(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const items = useMemo(() => menuItems[role] || [], [role]);
    const actions = useMemo(() => quickActions[role] || [], [role]);

    const handleQuickAction = (action) => {
        console.log(`Quick action triggered: ${action}`);
        // In a real app, this would trigger specific functionality
        alert(`Quick action: ${action}`);
    };

    // Auto-open submenu if current path matches a sub-item
    useEffect(() => {
        const newOpenSubmenus = {};
        items.forEach((item, index) => {
            if (item.subItems) {
                const isActive = item.subItems.some(subItem => {
                    // Check if current path matches sub-item path exactly
                    if (location.pathname === subItem.path) return true;

                    // Check if sub-item has query params and current location matches
                    if (subItem.path.includes('?')) {
                        const [basePath, queryParams] = subItem.path.split('?');
                        if (location.pathname === basePath) {
                            // Check if all query params in subItem are present in location.search
                            const params = new URLSearchParams(queryParams);
                            const searchParams = new URLSearchParams(location.search);
                            for (let [key, value] of params.entries()) {
                                if (searchParams.get(key) !== value) return false;
                            }
                            return true;
                        }
                    }
                    return false;
                });

                if (isActive) {
                    newOpenSubmenus[index] = true;
                }
            }
        });
        setOpenSubmenus(newOpenSubmenus);
    }, [location.pathname, location.search, items]);

    return (
        <aside
            className={cn(
                "fixed top-0 left-0 z-40 h-screen transition-all duration-300 ease-in-out bg-white border-r border-gray-200 flex flex-col",
                isExpanded ? "w-64" : "w-20"
            )}
        >
            <div className="h-full px-3 py-4 overflow-y-auto flex flex-col">
                {/* Logo Area */}
                <div className={cn(
                    "flex items-center mb-8 px-4 mt-2 transition-all duration-300",
                    isExpanded ? "justify-start" : "justify-center"
                )}>
                    {isExpanded ? (
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-teal-600">
                            ANYIGBA
                        </span>
                    ) : (
                        <span className="text-xl font-bold text-primary">A</span>
                    )}
                </div>

                {/* Toggle Button */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className={cn(
                        "absolute top-20 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:bg-gray-50 z-50 transition-all duration-300",
                        isExpanded ? "right-[-12px]" : "right-[-12px]"
                    )}
                >
                    {isExpanded ? (
                        <ChevronLeft className="w-4 h-4 text-gray-400" />
                    ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                </button>

                <div className={cn(
                    "mb-6 px-4 transition-all duration-300 overflow-hidden",
                    isExpanded ? "opacity-100" : "opacity-0 h-0 p-0"
                )}>
                    <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">
                        {role} Dashboard
                    </p>
                    <p className="text-sm font-medium text-gray-900 truncate">{user?.name || 'User'}</p>
                </div>

                {/* Quick Actions for Admin */}
                {role === 'admin' && isExpanded && (
                    <div className="mb-6 px-4">
                        <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-2">
                            Quick Actions
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            {actions.map((action, index) => (
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    className="h-10 text-xs flex flex-col items-center justify-center p-1"
                                    onClick={() => handleQuickAction(action.action)}
                                >
                                    <action.icon className="h-4 w-4 mb-1" />
                                    <span>{action.label}</span>
                                </Button>
                            ))}
                        </div>
                    </div>
                )}

                <ul className="space-y-1 font-medium flex-1">
                    {items.map((item, index) => (
                        <li key={item.path}>
                            <div>
                                <Link
                                    to={item.path}
                                    className={cn(
                                        "flex items-center p-3 rounded-xl transition-all duration-200 w-full",
                                        location.pathname === item.path
                                            ? "bg-primary text-white shadow-md shadow-primary/20"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                                    )}
                                >
                                    <item.icon className={cn(
                                        "flex-shrink-0",
                                        location.pathname === item.path ? "text-white" : "text-gray-500 group-hover:text-primary",
                                        isExpanded ? "w-5 h-5" : "w-5 h-5"
                                    )} />
                                    <span className={cn(
                                        "ml-3 transition-all duration-300 whitespace-nowrap flex-1 text-left",
                                        isExpanded ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                                    )}>
                                        {item.label}
                                    </span>
                                    {item.subItems && isExpanded && (
                                        <button
                                            onClick={() => toggleSubmenu(index)}
                                            className="ml-2"
                                        >
                                            {openSubmenus[index] ?
                                                <ChevronUp className="h-4 w-4" /> :
                                                <ChevronDown className="h-4 w-4" />
                                            }
                                        </button>
                                    )}
                                </Link>
                            </div>
                            {/* Sub-menu items */}
                            {item.subItems && isExpanded && openSubmenus[index] && (
                                <motion.ul
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="ml-8 mt-1 space-y-1 border-l border-gray-200 pl-3"
                                >
                                    {item.subItems.map((subItem, subIndex) => (
                                        <li key={subIndex}>
                                            <Link
                                                to={subItem.path}
                                                className={cn(
                                                    "flex items-center p-2 text-sm rounded-lg transition-all duration-200",
                                                    location.pathname === subItem.path ||
                                                        (subItem.path.includes('?') && location.search.includes(subItem.path.split('?')[1]))
                                                        ? "text-primary font-medium bg-primary/10"
                                                        : "text-gray-500 hover:text-primary hover:bg-gray-50"
                                                )}
                                            >
                                                <span>{subItem.label}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </motion.ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-gray-100 space-y-1">
                    <Link
                        to="/settings"
                        className="flex items-center p-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-colors"
                    >
                        <Settings className="w-5 h-5 text-gray-500" />
                        <span className={cn(
                            "ml-3 transition-all duration-300 whitespace-nowrap",
                            isExpanded ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                        )}>
                            My Profile
                        </span>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full p-3 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className={cn(
                            "ml-3 transition-all duration-300 whitespace-nowrap",
                            isExpanded ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                        )}>
                            Logout
                        </span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

CollapsibleSidebar.propTypes = {
    role: PropTypes.oneOf(['admin', 'seller', 'surveyor', 'buyer', 'lawyer']).isRequired,
};

export default CollapsibleSidebar;