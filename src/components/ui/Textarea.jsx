import * as React from "react"
import PropTypes from "prop-types"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"

const Textarea = React.forwardRef(({ className, error, ...props }, ref) => {
    // Animation variants
    const textareaVariants = {
        focus: { 
            scale: 1.01,
            transition: { duration: 0.2 }
        },
        hover: { 
            boxShadow: "0 0 0 4px rgba(32, 140, 130, 0.1)",
            transition: { duration: 0.2 }
        }
    }

    return (
        <div className="w-full">
            <motion.textarea
                className={cn(
                    "flex min-h-[120px] w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm ring-offset-background placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
                    error && "border-error focus-visible:ring-error bg-red-50",
                    className
                )}
                ref={ref}
                whileFocus={textareaVariants.focus}
                whileHover={textareaVariants.hover}
                {...props}
            />
            {error && <span className="text-xs text-error mt-1 ml-1">{error}</span>}
        </div>
    )
})
Textarea.displayName = "Textarea"

Textarea.propTypes = {
    className: PropTypes.string,
    error: PropTypes.string,
}

export { Textarea }