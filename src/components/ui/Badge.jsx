import * as React from "react"
import PropTypes from "prop-types"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"

const Badge = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
    const variants = {
        default: "bg-gray-100 text-gray-800 border-transparent",
        approved: "bg-green-100 text-green-800 border-transparent",
        pending: "bg-amber-100 text-amber-800 border-transparent",
        rejected: "bg-red-100 text-red-800 border-transparent",
        verified: "bg-primary/10 text-primary border-transparent",
        draft: "bg-gray-100 text-gray-600 border-transparent",
        outline: "bg-transparent border-gray-300 text-gray-700",
        premium: "bg-gradient-to-r from-primary to-teal-500 text-white border-transparent shadow-sm",
        info: "bg-sky-100 text-sky-800 border-transparent",
    }

    // Animation variants
    const badgeVariants = {
        initial: { opacity: 0, scale: 0.8 },
        animate: { 
            opacity: 1, 
            scale: 1,
            transition: { 
                type: "spring", 
                stiffness: 300, 
                damping: 20 
            }
        },
        whileHover: { 
            scale: 1.05,
            transition: { duration: 0.2 }
        }
    }

    return (
        <motion.div
            ref={ref}
            className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                variants[variant],
                className
            )}
            initial="initial"
            animate="animate"
            whileHover={badgeVariants.whileHover}
            {...props}
        />
    )
})
Badge.displayName = "Badge"

Badge.propTypes = {
    className: PropTypes.string,
    variant: PropTypes.oneOf(['default', 'approved', 'pending', 'rejected', 'verified', 'draft', 'outline', 'premium', 'info']),
}

export { Badge }