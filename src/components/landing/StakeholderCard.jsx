import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Card, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

export default function StakeholderCard({ icon: Icon, role, benefits, className }) {
    // Check if the role requires internal onboarding
    const isInternalOnboarding = role === 'Surveyor' || role === 'Admin'

    // Animation variants
    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 20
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
            <Card className={cn("h-full hover:shadow-xl transition-all duration-300 border-t-4 border-t-primary", className)} hoverEffect={true}>
                <CardContent className="flex flex-col items-center text-center space-y-6 p-8">
                    <motion.div
                        className="w-20 h-20 bg-gradient-to-br from-primary to-teal-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 group-hover:rotate-6 transition-transform duration-300"
                        whileHover={{
                            scale: 1.1,
                            rotate: [3, -3, 3],
                            transition: { duration: 0.5 }
                        }}
                    >
                        <Icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <motion.h3
                        className="text-2xl font-bold text-secondary"
                        whileHover={{ color: "#208C82", transition: { duration: 0.2 } }}
                    >
                        {role}
                    </motion.h3>
                    <ul className="space-y-3 text-left w-full">
                        {benefits.map((benefit, idx) => (
                            <motion.li
                                key={idx}
                                className="flex items-start gap-3 group/benefit"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                            >
                                <div className="mt-1 bg-green-100 rounded-full p-0.5 group-hover/benefit:bg-green-200 transition-colors">
                                    <Check className="w-3 h-3 text-green-600" />
                                </div>
                                <span className="text-gray-600 text-sm font-medium group-hover/benefit:text-gray-800 transition-colors">{benefit}</span>
                            </motion.li>
                        ))}
                    </ul>
                    {!isInternalOnboarding ? (
                        <Link to={`/register?role=${role.toLowerCase()}`} className="w-full mt-auto pt-4">
                            <Button
                                className="w-full group/button"
                                size="lg"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Sign Up as {role}
                                <span className="ml-2 group-hover/button:translate-x-1 transition-transform">→</span>
                            </Button>
                        </Link>
                    ) : (
                        <div className="w-full mt-auto pt-4">
                            <Button
                                className="w-full"
                                size="lg"
                                disabled
                                whileHover={{ scale: 1.02 }}
                            >
                                Internal Onboarding Only
                            </Button>
                        </div>
                    )}
                    {isInternalOnboarding && (
                        <p className="text-xs text-gray-500 italic mt-2">
                            * {role}s are onboarded through internal processes
                        </p>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    )
}

StakeholderCard.propTypes = {
    icon: PropTypes.elementType.isRequired,
    role: PropTypes.string.isRequired,
    benefits: PropTypes.arrayOf(PropTypes.string).isRequired,
    className: PropTypes.string,
    index: PropTypes.number,
}