
import PropTypes from "prop-types"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "../../lib/utils"

const Modal = ({ open, onClose, children, className }) => {
    // Animation variants
    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 }
    }

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        },
        exit: {
            opacity: 0,
            scale: 0.95,
            y: 20,
            transition: { duration: 0.2 }
        }
    }

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={onClose}
                    />

                    {/* Modal Content */}
                    <motion.div
                        className={cn(
                            "relative z-50 bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto",
                            className
                        )}
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <motion.button
                            onClick={onClose}
                            className="absolute right-4 top-4 rounded-full p-1 hover:bg-gray-100 opacity-70 transition-all hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <X className="h-5 w-5 text-gray-500" />
                            <span className="sr-only">Close</span>
                        </motion.button>
                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

Modal.propTypes = {
    open: PropTypes.bool,
    onClose: PropTypes.func,
    children: PropTypes.node,
    className: PropTypes.string,
}

const ModalHeader = ({ className, children, ...props }) => (
    <div className={cn("flex flex-col space-y-1.5 p-6 border-b border-gray-100", className)} {...props}>
        {children}
    </div>
)

ModalHeader.propTypes = {
    className: PropTypes.string,
    children: PropTypes.node,
}

const ModalTitle = ({ className, children, ...props }) => (
    <motion.h2
        className={cn("text-xl font-bold leading-none tracking-tight text-secondary", className)}
        {...props}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
    >
        {children}
    </motion.h2>
)

ModalTitle.propTypes = {
    className: PropTypes.string,
    children: PropTypes.node,
}

const ModalContent = ({ className, children, ...props }) => (
    <motion.div
        className={cn("p-6", className)}
        {...props}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.3 }}
    >
        {children}
    </motion.div>
)

ModalContent.propTypes = {
    className: PropTypes.string,
    children: PropTypes.node,
}

const ModalFooter = ({ className, children, ...props }) => (
    <motion.div
        className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 p-6 pt-0 bg-gray-50/50 rounded-b-2xl", className)}
        {...props}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
    >
        {children}
    </motion.div>
)

ModalFooter.propTypes = {
    className: PropTypes.string,
    children: PropTypes.node,
}

export { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter }