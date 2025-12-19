import * as React from "react"
import PropTypes from "prop-types"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"

const Input = React.forwardRef(({ className, type, icon, error, ...props }, ref) => {
    // Animation variants
    const inputVariants = {
        focus: { 
            scale: 1.02,
            transition: { duration: 0.2 }
        },
        hover: { 
            boxShadow: "0 0 0 4px rgba(32, 140, 130, 0.1)",
            transition: { duration: 0.2 }
        }
    }

    return (
        <div className="relative w-full">
            {icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    {icon}
                </div>
            )}
            <motion.input
                type={type}
                className={cn(
                    "flex h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
                    icon && "pl-10",
                    error && "border-error focus-visible:ring-error bg-red-50",
                    className
                )}
                ref={ref}
                whileFocus={inputVariants.focus}
                whileHover={inputVariants.hover}
                {...props}
            />
            {error && <span className="text-xs text-error mt-1 ml-1">{error}</span>}
        </div>
    )
})
Input.displayName = "Input"

Input.propTypes = {
    className: PropTypes.string,
    type: PropTypes.string,
    icon: PropTypes.node,
    error: PropTypes.string,
}

export { Input }