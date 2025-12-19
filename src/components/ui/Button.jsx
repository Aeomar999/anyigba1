import * as React from "react"
import PropTypes from "prop-types"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
import { cn } from "../../lib/utils"

const Button = React.forwardRef(({ className, variant = "primary", size = "default", isLoading = false, children, ...props }, ref) => {
    const variants = {
        primary: "bg-gradient-to-r from-primary to-teal-600 text-white hover:from-teal-600 hover:to-primary shadow-md hover:shadow-lg",
        secondary: "bg-neutral text-secondary hover:bg-gray-200 hover:shadow-md",
        danger: "bg-gradient-to-r from-error to-red-700 text-white hover:from-red-700 hover:to-error shadow-md hover:shadow-lg",
        outline: "border-2 border-primary text-primary bg-transparent hover:bg-primary/10 hover:shadow-md",
        ghost: "hover:bg-gray-100 text-secondary hover:shadow-sm",
        link: "text-primary underline-offset-4 hover:underline",
        glass: "bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 shadow-lg hover:shadow-xl",
    }

    const sizes = {
        default: "h-11 px-6 py-3 rounded-xl text-sm font-medium",
        sm: "h-9 rounded-lg px-3 text-xs font-medium",
        lg: "h-14 rounded-2xl px-8 text-base font-semibold",
        icon: "h-11 w-11 p-2 rounded-xl",
    }

    // Animation variants
    const animationVariants = {
        whileHover: { 
            scale: 1.03,
            transition: { duration: 0.2, type: "spring", stiffness: 400 }
        },
        whileTap: { 
            scale: 0.98,
            transition: { duration: 0.1 }
        }
    }

    return (
        <motion.button
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                variants[variant],
                sizes[size],
                className
            )}
            ref={ref}
            whileHover={animationVariants.whileHover}
            whileTap={animationVariants.whileTap}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
        </motion.button>
    )
})
Button.displayName = "Button"

Button.propTypes = {
    className: PropTypes.string,
    variant: PropTypes.oneOf(['primary', 'secondary', 'danger', 'outline', 'ghost', 'link', 'glass']),
    size: PropTypes.oneOf(['default', 'sm', 'lg', 'icon']),
    isLoading: PropTypes.bool,
    children: PropTypes.node,
    disabled: PropTypes.bool,
}

export { Button }