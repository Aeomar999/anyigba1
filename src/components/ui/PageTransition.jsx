import { motion } from 'framer-motion'


const pageVariants = {
    initial: {
        opacity: 0,
        y: 20
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.61, 1, 0.88, 1], // Ease out cubic
            staggerChildren: 0.1
        }
    },
    exit: {
        opacity: 0,
        y: 20,
        transition: {
            duration: 0.3,
            ease: [0.61, 1, 0.88, 1]
        }
    }
}

/**
 * Wraps page content to provide smooth enter/exit animations
 */
export default function PageTransition({ children, className = "" }) {
    // We can use the location key to trigger animations on route change if needed,
    // but often wrapping the Outlet or the page content itself is sufficient.

    return (
        <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            className={`w-full h-full ${className}`}
        >
            {children}
        </motion.div>
    )
}
