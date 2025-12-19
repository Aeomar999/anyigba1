import * as React from "react"
import PropTypes from "prop-types"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "../../lib/utils"

const Select = React.forwardRef(({
    className,
    children,
    error,
    disabled,
    placeholder = "Select an option",
    ...props
}) => {
    const [isFocused, setIsFocused] = React.useState(false)
    const [isOpen, setIsOpen] = React.useState(false)
    const selectRef = React.useRef(null)

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false)
                setIsFocused(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            if (!disabled) {
                setIsOpen(!isOpen)
                setIsFocused(true)
            }
        }
        if (e.key === "Escape") {
            setIsOpen(false)
            setIsFocused(false)
        }
    }

    // Enhanced animation variants
    const selectVariants = {
        rest: {
            scale: 1,
            boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
        },
        hover: {
            scale: 1.005,
            boxShadow: "0 4px 6px -1px rgba(32, 140, 130, 0.1), 0 2px 4px -1px rgba(32, 140, 130, 0.06)",
            transition: { duration: 0.2, ease: "easeOut" }
        },
        focus: {
            scale: 1.01,
            boxShadow: "0 0 0 4px rgba(32, 140, 130, 0.15), 0 4px 6px -1px rgba(32, 140, 130, 0.1)",
            transition: { duration: 0.2, ease: "easeOut" }
        },
        error: {
            scale: 1,
            boxShadow: "0 0 0 4px rgba(220, 38, 38, 0.15), 0 4px 6px -1px rgba(220, 38, 38, 0.1)",
            borderColor: "#dc2626"
        }
    }

    const iconVariants = {
        rest: { rotate: 0 },
        hover: { rotate: 0, y: 1 },
        open: { rotate: 180, transition: { duration: 0.3, ease: "easeInOut" } }
    }

    const dropdownVariants = {
        closed: {
            opacity: 0,
            y: -10,
            scale: 0.95,
            transition: { duration: 0.15 }
        },
        open: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.2,
                ease: "easeOut",
                staggerChildren: 0.05
            }
        }
    }

    const optionVariants = {
        closed: { opacity: 0, y: -5 },
        open: { opacity: 1, y: 0 }
    }

    return (
        <div className="relative w-full" ref={selectRef}>
            <motion.div
                className={cn(
                    // Base styles
                    "flex h-12 w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 cursor-pointer",
                    // Background & border
                    "bg-gradient-to-b from-white to-gray-50 border-2 border-gray-200",
                    // Text & placeholder
                    "text-secondary placeholder:text-gray-400 placeholder:font-normal",
                    // Focus styles
                    "focus:outline-none focus:border-primary focus:bg-white focus:shadow-lg",
                    // Focus ring for accessibility (WCAG 2.4.7)
                    "focus-visible:ring-4 focus-visible:ring-primary/20 focus-visible:ring-offset-2",
                    // Hover styles
                    "hover:border-primary/50 hover:bg-white hover:shadow-md",
                    // Disabled styles
                    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-100 disabled:text-gray-500 disabled:border-gray-200",
                    // Error styles
                    error && "border-error focus:border-error focus:ring-error/20 bg-red-50/50",
                    // Open state
                    isOpen && "border-primary bg-white shadow-lg",
                    className
                )}
                tabIndex={disabled ? -1 : 0}
                onKeyDown={handleKeyDown}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                onFocus={() => !disabled && setIsFocused(true)}
                onBlur={() => !isOpen && setIsFocused(false)}
                variants={error ? selectVariants.error : selectVariants}
                initial="rest"
                animate={
                    error ? "error" :
                        isOpen || isFocused ? "focus" :
                            "rest"
                }
                whileHover={!disabled ? "hover" : "rest"}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? `${props.id}-error` : undefined}
                aria-expanded={isOpen}
                role="combobox"
            >
                <span className={cn(!props.value && "text-gray-400")}>
                    {props.value || placeholder}
                </span>

                {/* Animated chevron icon */}
                <motion.div
                    className={cn(
                        "transition-colors duration-200",
                        isFocused || isOpen ? "text-primary" : "text-gray-500",
                        disabled && "text-gray-300"
                    )}
                    variants={iconVariants}
                    initial="rest"
                    animate={isOpen ? "open" : isFocused ? "hover" : "rest"}
                >
                    <ChevronDown className="h-5 w-5" />
                </motion.div>
            </motion.div>

            {/* Dropdown options */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute z-50 mt-1 w-full min-w-[180px] max-h-60 overflow-auto rounded-xl bg-white shadow-lg border border-gray-200 py-1"
                        variants={dropdownVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        role="listbox"
                    >
                        {React.Children.map(children, (child, index) => {
                            if (React.isValidElement(child)) {
                                return (
                                    <motion.div
                                        key={index}
                                        className={cn(
                                            "px-4 py-2 text-sm cursor-pointer transition-colors duration-150",
                                            child.props.value === props.value
                                                ? "bg-primary/10 text-primary font-medium"
                                                : "text-gray-700 hover:bg-gray-100",
                                            disabled && "cursor-not-allowed opacity-50"
                                        )}
                                        variants={optionVariants}
                                        initial="closed"
                                        animate="open"
                                        exit="closed"
                                        onClick={() => {
                                            if (!disabled) {
                                                props.onChange && props.onChange({
                                                    target: {
                                                        name: props.name,
                                                        value: child.props.value
                                                    }
                                                })
                                                setIsOpen(false)
                                                setIsFocused(false)
                                            }
                                        }}
                                        role="option"
                                        aria-selected={child.props.value === props.value}
                                    >
                                        {child.props.children}
                                    </motion.div>
                                )
                            }
                            return child
                        })}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Error message */}
            {error && (
                <motion.span
                    id={`${props.id}-error`}
                    className="block text-xs text-error mt-1.5 ml-1 font-medium"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    role="alert"
                >
                    {error}
                </motion.span>
            )}
        </div>
    )
})

Select.displayName = "Select"

Select.propTypes = {
    className: PropTypes.string,
    children: PropTypes.node,
    error: PropTypes.string,
    disabled: PropTypes.bool,
    id: PropTypes.string,
    name: PropTypes.string,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    onChange: PropTypes.func,
    placeholder: PropTypes.string
}

export { Select }