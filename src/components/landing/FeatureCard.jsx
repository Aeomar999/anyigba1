import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { Card, CardContent } from '../ui/Card'
import { cn } from '../../lib/utils'

export default function FeatureCard({ icon: Icon, title, description, className }) {
    // Animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    }

    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
        >
            <Card className={cn("h-full hover:shadow-xl transition-all duration-300 group", className)} hoverEffect={true}>
                <CardContent className="flex flex-col items-center text-center space-y-4 p-6">
                    <motion.div
                        className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300"
                        whileHover={{
                            rotate: [0, 10, -10, 0],
                            transition: { duration: 0.5 }
                        }}
                    >
                        <Icon className="w-8 h-8 text-primary group-hover:text-primary/80 transition-colors" />
                    </motion.div>
                    <motion.h3
                        className="text-xl font-bold text-secondary group-hover:text-primary transition-colors"
                        whileHover={{ x: 5, transition: { duration: 0.2 } }}
                    >
                        {title}
                    </motion.h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                </CardContent>
            </Card>
        </motion.div>
    )
}

FeatureCard.propTypes = {
    icon: PropTypes.elementType.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    className: PropTypes.string,
    index: PropTypes.number,
}