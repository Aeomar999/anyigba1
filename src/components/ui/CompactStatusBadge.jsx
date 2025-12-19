import { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const CompactStatusBadge = forwardRef(({
    status,
    compact = false,
    className,
    ...props
}, ref) => {
    // Status configurations
    const statusConfig = {
        active: {
            icon: '🔥',
            label: 'Active',
            colorClass: 'bg-orange-50 text-orange-500 border-orange-100',
            spinner: false
        },
        pending: {
            icon: null,
            label: 'Pending',
            colorClass: 'bg-yellow-50 text-yellow-600 border-yellow-100',
            spinner: true
        },
        sold: {
            icon: '🏠',
            label: 'Sold',
            colorClass: 'bg-blue-500 text-white border-blue-600',
            spinner: false
        },
        completed: {
            icon: '✅',
            label: 'Completed',
            colorClass: 'bg-green-50 text-green-600 border-green-100',
            spinner: false
        },
        'in-progress': {
            icon: null,
            label: 'In Progress',
            colorClass: 'bg-blue-50 text-blue-600 border-blue-100',
            spinner: true
        },
        approved: {
            icon: '✓',
            label: 'Approved',
            colorClass: 'bg-green-50 text-green-600 border-green-100',
            spinner: false
        },
        rejected: {
            icon: '✗',
            label: 'Rejected',
            colorClass: 'bg-red-50 text-red-600 border-red-100',
            spinner: false
        },
        draft: {
            icon: '📝',
            label: 'Draft',
            colorClass: 'bg-gray-100 text-gray-600 border-gray-200',
            spinner: false
        },
        verified: {
            icon: '✓',
            label: 'Verified',
            colorClass: 'bg-purple-50 text-purple-600 border-purple-100',
            spinner: false
        },
        new: {
            icon: '🆕',
            label: 'New',
            colorClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
            spinner: false
        }
    };

    const config = statusConfig[status?.toLowerCase()] || statusConfig.draft;

    if (compact) {
        // Compact mode - icon only
        return (
            <div
                ref={ref}
                title={config.label}
                className={cn(
                    "inline-flex items-center justify-center rounded-full border",
                    config.colorClass,
                    "w-8 h-8",
                    className
                )}
                {...props}
            >
                {config.spinner ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                    <span className="text-lg">{config.icon}</span>
                )}
            </div>
        );
    }

    // Normal mode - icon with text
    return (
        <motion.span
            ref={ref}
            className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold transition-all duration-200",
                config.colorClass,
                className
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            {...props}
        >
            {config.spinner ? (
                <span className="w-1.5 h-1.5 border border-current rounded-full mr-1.5"></span>
            ) : (
                <span className="mr-1.5">{config.icon}</span>
            )}
            {config.label}
        </motion.span>
    );
});

CompactStatusBadge.displayName = "CompactStatusBadge";

CompactStatusBadge.propTypes = {
    status: PropTypes.string.isRequired,
    compact: PropTypes.bool,
    className: PropTypes.string
};

export { CompactStatusBadge };