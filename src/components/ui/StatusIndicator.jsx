import * as React from "react"
import PropTypes from "prop-types"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"
import { getStatusConfig } from "../../utils/statusUtils"

const StatusIndicator = React.forwardRef(({ 
    status, 
    showLabel = true, 
    showDot = true, 
    size = "md", 
    className, 
    ...props 
}, ref) => {
    const config = getStatusConfig(status)
    
    const sizes = {
        sm: "h-2 w-2",
        md: "h-3 w-3",
        lg: "h-4 w-4"
    }
    
    const dotSize = sizes[size] || sizes.md
    
    return (
        <div 
            ref={ref}
            className={cn(
                "inline-flex items-center",
                className
            )}
            {...props}
        >
            {showDot && (
                <motion.span
                    className={cn(
                        "rounded-full",
                        dotSize
                    )}
                    style={{ backgroundColor: config.color }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                        type: "spring", 
                        stiffness: 300, 
                        damping: 20 
                    }}
                />
            )}
            {showLabel && (
                <span className={cn(
                    "ml-2 font-medium",
                    size === "sm" && "text-xs",
                    size === "md" && "text-sm",
                    size === "lg" && "text-base"
                )}>
                    {config.label}
                </span>
            )}
        </div>
    )
})

StatusIndicator.displayName = "StatusIndicator"

StatusIndicator.propTypes = {
    status: PropTypes.string.isRequired,
    showLabel: PropTypes.bool,
    showDot: PropTypes.bool,
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
    className: PropTypes.string,
}

export { StatusIndicator }