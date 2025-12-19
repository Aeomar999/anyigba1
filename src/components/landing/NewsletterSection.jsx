import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent } from '../ui/Card'

export default function NewsletterSection() {
    const [email, setEmail] = useState('')
    const [subscribed, setSubscribed] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (email) {
            setSubscribed(true)
            setEmail('')
            setTimeout(() => setSubscribed(false), 3000)
        }
    }

    // Animation variants
    const sectionVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
                duration: 0.6,
                ease: "easeOut"
            }
        }
    }

    const floatingElementVariants = {
        animate: {
            y: [0, -15, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    }

    const mailIconVariants = {
        animate: {
            scale: [1, 1.1, 1],
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    }

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-10 w-48 h-48 bg-teal-500/5 rounded-full blur-2xl"></div>
                <motion.div
                    className="absolute top-1/4 left-1/4 w-32 h-32 bg-amber-500/10 rounded-full blur-xl"
                    animate={{
                        y: [0, -20, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <Card className="bg-neutral overflow-hidden border-none shadow-lg">
                        <CardContent className="p-0">
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                <div className="p-12 flex flex-col justify-center">
                                    <motion.div 
                                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit mb-6"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2, duration: 0.5 }}
                                    >
                                        <Mail className="w-4 h-4" />
                                        <span>Stay Updated</span>
                                    </motion.div>
                                    <motion.h2 
                                        className="text-3xl sm:text-4xl font-bold text-secondary mb-4"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3, duration: 0.5 }}
                                    >
                                        Get the Latest Land Listings
                                    </motion.h2>
                                    <motion.p 
                                        className="text-gray-600 mb-8 text-lg"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4, duration: 0.5 }}
                                    >
                                        Subscribe to our newsletter to receive notifications about new verified properties, market trends, and platform updates.
                                    </motion.p>

                                    {subscribed ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 border border-green-200 mb-6"
                                        >
                                            <CheckCircle2 className="w-6 h-6" />
                                            <div>
                                                <p className="font-bold">Successfully Subscribed!</p>
                                                <p className="text-sm">Thank you for joining our community.</p>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.form 
                                            onSubmit={handleSubmit} 
                                            className="flex flex-col sm:flex-row gap-4 mb-6"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5, duration: 0.5 }}
                                        >
                                            <div className="flex-grow">
                                                <Input
                                                    type="email"
                                                    placeholder="Enter your email address"
                                                    className="h-12 bg-white"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                            </div>
                                            <Button 
                                                size="lg" 
                                                className="h-12 px-8 group"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                Subscribe
                                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </motion.form>
                                    )}

                                    <motion.p 
                                        className="text-xs text-gray-500"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.6, duration: 0.5 }}
                                    >
                                        By subscribing, you agree to our Terms of Service and Privacy Policy.
                                    </motion.p>
                                </div>
                                <div className="bg-primary/5 relative hidden lg:block min-h-[400px]">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="relative w-64 h-64">
                                            <motion.div
                                                className="absolute inset-0 bg-primary/20 rounded-full"
                                                animate={{ scale: [1, 1.1, 1] }}
                                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                            />
                                            <motion.div
                                                className="absolute inset-4 bg-primary/40 rounded-full"
                                                animate={{ scale: [1, 1.15, 1] }}
                                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center z-10">
                                                <motion.div variants={mailIconVariants} animate="animate">
                                                    <Mail className="w-24 h-24 text-primary" />
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Floating elements */}
                                    <motion.div
                                        className="absolute top-10 left-10 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center"
                                        variants={floatingElementVariants}
                                        animate="animate"
                                    >
                                        <div className="w-8 h-8 bg-amber-500 rounded-full"></div>
                                    </motion.div>
                                    <motion.div
                                        className="absolute bottom-10 right-10 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center"
                                        variants={floatingElementVariants}
                                        animate="animate"
                                        transition={{ delay: 1, duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <div className="w-6 h-6 bg-teal-500 rounded-full"></div>
                                    </motion.div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    )
}