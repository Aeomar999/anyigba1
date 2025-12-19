import * as React from "react"
import PropTypes from "prop-types"
import { motion } from "framer-motion"
import { cn } from "../../lib/utils"

const Card = React.forwardRef(({ className, variant = "default", hoverEffect = true, ...props }, ref) => {
    const variants = {
        default: "bg-white border-gray-100 shadow-sm hover:shadow-md",
        glass: "bg-white/80 backdrop-blur-md border-white/50 shadow-lg",
        outline: "bg-transparent border-2 border-gray-200",
        elevated: "bg-white shadow-xl border-none hover:shadow-2xl",
    }

    // Card animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
                duration: 0.3,
                ease: "easeOut"
            }
        },
        hover: hoverEffect ? { 
            y: -8, 
            transition: { 
                duration: 0.25, 
                type: "spring", 
                stiffness: 300 
            } 
        } : {}
    }

    return (
        <motion.div
            ref={ref}
            className={cn(
                "rounded-2xl border text-card-foreground overflow-hidden transition-all duration-300",
                variants[variant],
                className
            )}
            variants={cardVariants}
            whileHover={cardVariants.hover}
            initial="hidden"
            animate="visible"
            {...props}
        />
    )
})
Card.displayName = "Card"

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("flex flex-col space-y-1.5 p-6", className)}
        {...props}
    />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
    <h3
        ref={ref}
        className={cn(
            "text-2xl font-bold leading-none tracking-tight text-secondary",
            className
        )}
        {...props}
    />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
    <p
        ref={ref}
        className={cn("text-sm text-gray-500", className)}
        {...props}
    />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("flex items-center p-6 pt-0", className)}
        {...props}
    />
))
CardFooter.displayName = "CardFooter"

Card.propTypes = {
    className: PropTypes.string,
    variant: PropTypes.oneOf(['default', 'glass', 'outline', 'elevated']),
    hoverEffect: PropTypes.bool,
}

CardHeader.propTypes = {
    className: PropTypes.string,
}

CardTitle.propTypes = {
    className: PropTypes.string,
}

CardDescription.propTypes = {
    className: PropTypes.string,
}

CardContent.propTypes = {
    className: PropTypes.string,
}

CardFooter.propTypes = {
    className: PropTypes.string,
}

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }