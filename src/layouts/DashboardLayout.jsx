import PropTypes from 'prop-types'
import { AnimatePresence } from 'framer-motion'
import { cn } from '../lib/utils'
import PageTransition from '../components/ui/PageTransition'
import CollapsibleSidebar from '../components/layout/CollapsibleSidebar'
import { SidebarProvider } from '../context/SidebarContext'
import { useSidebar } from '../hooks/useSidebar'

export default function DashboardLayout({ children, role }) {
    return (
        <SidebarProvider>
            <DashboardLayoutContent role={role}>{children}</DashboardLayoutContent>
        </SidebarProvider>
    )
}

function DashboardLayoutContent({ children, role }) {
    const { isExpanded } = useSidebar()

    return (
        <div className="min-h-screen bg-neutral flex">
            {/* Sidebar */}
            <CollapsibleSidebar role={role} />

            {/* Main Content */}
            <div
                className={cn(
                    "flex-1 flex flex-col transition-all duration-300 ease-in-out",
                    isExpanded ? "ml-64" : "ml-20"
                )}
            >
                <AnimatePresence mode="wait">
                    <PageTransition className="p-8 max-w-7xl mx-auto flex-1 w-full">
                        {children}
                    </PageTransition>
                </AnimatePresence>
            </div>
        </div>
    )
}

DashboardLayout.propTypes = {
    children: PropTypes.node.isRequired,
    role: PropTypes.oneOf(['admin', 'seller', 'surveyor', 'buyer', 'lawyer']).isRequired,
}
