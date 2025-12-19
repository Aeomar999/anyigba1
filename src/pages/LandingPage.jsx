import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, CheckCircle, MapPin, FileText, Home, Briefcase, Star, ArrowRight, Users, TrendingUp, Award, Globe } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import FeatureCard from '../components/landing/FeatureCard'

import NewsletterSection from '../components/landing/NewsletterSection'
import PropertyCard from '../components/landing/PropertyCard'
import LandCard from '../components/landing/LandCard'
import HeroBackground from '../components/landing/HeroBackground'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'

export default function LandingPage() {
    const navigate = useNavigate()

    const stats = [
        { label: 'Verified Properties', value: '5,000+' },
        { label: 'Active Users', value: '50,000+' },
        { label: 'Completed Surveys', value: '2,000+' },
        { label: 'Uptime', value: '99.9%' },
    ]

    const features = [
        {
            icon: Shield,
            title: 'Secure Document Management',
            description: 'End-to-end encryption with comprehensive audit trails. All your property documents stored securely with version control.',
        },
        {
            icon: CheckCircle,
            title: 'Verified Property Listings',
            description: 'Every property undergoes rigorous verification. Browse with confidence knowing all listings are authenticated.',
        },
        {
            icon: MapPin,
            title: 'Professional Survey Services',
            description: 'Connect with certified surveyors for accurate land measurements, site plans, and settlement documentation.',
        },
        {
            icon: FileText,
            title: 'Transparent Transaction History',
            description: 'Complete audit trails for every transaction. Track document approvals, survey progress, and ownership history.',
        },
        {
            icon: Users,
            title: 'Multi-Stakeholder Collaboration',
            description: 'Unified platform for buyers, sellers, surveyors, and admins to collaborate seamlessly on property transactions.',
        },
        {
            icon: TrendingUp,
            title: 'Market Insights',
            description: 'Access real-time market data and trends to make informed decisions about property investments.',
        },
        {
            icon: Award,
            title: 'Certified Professionals',
            description: 'Work with licensed and verified surveyors and real estate professionals for all your property needs.',
        },
        {
            icon: Globe,
            title: 'Nationwide Coverage',
            description: 'Access property listings and services across all regions of Ghana with expanding coverage.',
        },
    ]

    const stakeholders = [
        {
            icon: Home,
            role: 'Buyer',
            description: 'Find your dream property with confidence.',
            benefits: [
                'Browse verified land listings',
                'Advanced search and filtering',
                'View property documents',
                'Submit purchase requests',
                'Save favorite properties',
                'Receive price alerts',
            ],
            color: 'text-blue-600',
            buttonColor: 'bg-blue-600 hover:bg-blue-700 text-white',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: Briefcase,
            role: 'Seller',
            description: 'List your property and reach thousands of buyers.',
            benefits: [
                'List properties for sale',
                'Request professional surveys',
                'Track buyer interest',
                'Manage documents securely',
                'View listing analytics',
                'Direct communication with buyers',
            ],
            color: 'text-teal-600',
            buttonColor: 'bg-teal-600 hover:bg-teal-700 text-white',
            image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
    ]

    const featuredProperties = [
        {
            id: 1,
            title: 'Luxury Villa in East Legon',
            location: 'East Legon, Accra',
            price: 'GH₵ 4,500,000',
            beds: 5,
            baths: 6,
            sqft: 4500,
            status: 'For Sale',
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            title: 'Modern Apartment in Cantonments',
            location: 'Cantonments, Accra',
            price: 'GH₵ 2,800,000',
            beds: 3,
            baths: 3,
            sqft: 2100,
            status: 'For Sale',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 3,
            title: 'Executive House in Airport Hills',
            location: 'Airport Hills, Accra',
            price: 'GH₵ 6,200,000',
            beds: 6,
            baths: 7,
            sqft: 5500,
            status: 'For Sale',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ]

    const landListings = [
        {
            id: 1,
            title: 'Prime Residential Land',
            location: 'Oyarifa, Accra',
            price: 'GH₵ 150,000',
            size: '70 x 100 ft',
            type: 'Residential',
            zoning: 'R2',
            terrain: 'Flat',
            documents: true,
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            title: 'Commercial Plot',
            location: 'Tema Comm. 25',
            price: 'GH₵ 450,000',
            size: '100 x 100 ft',
            type: 'Commercial',
            zoning: 'C1',
            terrain: 'Level',
            documents: true,
            image: 'https://images.unsplash.com/photo-1626006096536-15ec1c9b70ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 3,
            title: 'Serviced Plot',
            location: 'Prampram',
            price: 'GH₵ 80,000',
            size: '70 x 100 ft',
            type: 'Residential',
            zoning: 'R1',
            terrain: 'Flat',
            documents: true,
            image: 'https://images.unsplash.com/photo-1629016943332-8bf8bc05e799?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 4,
            title: 'Beachfront Land',
            location: 'Ada Foah',
            price: 'GH₵ 250,000',
            size: '100 x 100 ft',
            type: 'Mixed Use',
            zoning: 'T1',
            terrain: 'Sandy',
            documents: true,
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ]

    const howItWorks = [
        {
            step: '1',
            title: 'Create Account',
            description: 'Sign up based on your role: Buyer or Seller',
        },
        {
            step: '2',
            title: 'Get Verified',
            description: 'Complete verification process for secure access',
        },
        {
            step: '3',
            title: 'Start Transacting',
            description: 'List properties or browse lands',
        },
        {
            step: '4',
            title: 'Secure Completion',
            description: 'Complete transactions with full transparency and documentation',
        },
    ]

    const testimonials = [
        {
            name: "Kwame O.",
            role: "Property Developer",
            content: "ANYIGBA transformed how we acquire land. The verification process saved us months of due diligence.",
            rating: 5
        },
        {
            name: "Sarah A.",
            role: "First-time Buyer",
            content: "I was afraid of land guards and litigation. ANYIGBA gave me peace of mind with their verified listings.",
            rating: 5
        },
        {
            name: "Emmanuel K.",
            role: "Licensed Surveyor",
            content: "The platform makes it easy to manage survey requests and deliver documents securely to clients.",
            rating: 5
        }
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }



    // Enhanced animation for feature cards
    const featureCardVariants = {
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



    // Enhanced animation for how it works steps
    const stepVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    }

    // Enhanced animation for testimonials
    const testimonialVariants = {
        hidden: { opacity: 0, y: 20 },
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

    // Event handlers for buttons
    const handleGetStarted = () => {
        console.log('Get Started button clicked')
        // Future implementation: Navigate to registration page
    }

    const handleSeeHowItWorks = () => {
        console.log('See How It Works button clicked')
        // Future implementation: Scroll to how-it-works section
    }

    const handleViewAllProperties = () => {
        navigate('/properties')
    }

    const handleViewAllLands = () => {
        navigate('/lands')
    }

    return (
        <div className="min-h-screen bg-white font-sans text-secondary">
            <Navbar />

            {/* Hero Section */}
            <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-neutral py-24 sm:py-32">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <HeroBackground />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        className="text-center max-w-4xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm"
                        >
                            🚀 The Future of Real Estate in Ghana
                        </motion.div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-secondary mb-8 tracking-tight leading-tight">
                            Secure Land Transactions, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-600">Simplified</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                            ANYIGBA is your trusted platform for transparent property management.
                            Connect buyers, sellers, and surveyors in one secure ecosystem.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/register">
                                <Button
                                    size="lg"
                                    className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                                    onClick={handleGetStarted}
                                >
                                    Get Started Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <a href="#how-it-works">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="text-lg px-8 py-6 border-2 hover:bg-gray-50"
                                    onClick={handleSeeHowItWorks}
                                >
                                    See How It Works
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            >
                                <motion.div
                                    className="text-4xl sm:text-5xl font-bold text-primary mb-2 tracking-tight"
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 200 }}
                                >
                                    {stat.value}
                                </motion.div>
                                <div className="text-gray-500 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-neutral/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
                            Why Choose ANYIGBA?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Built with security, transparency, and efficiency at its core
                        </p>
                    </div>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                variants={featureCardVariants}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            >
                                <FeatureCard {...feature} index={index} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Featured Properties Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
                                Featured Properties
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl">
                                Discover our hand-picked selection of premium properties
                            </p>
                        </div>
                        <Button variant="outline" className="hidden sm:flex" onClick={handleViewAllProperties}>View All Properties</Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProperties.map((property, index) => (
                            <PropertyCard key={property.id} property={property} index={index} />
                        ))}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Button variant="outline" className="w-full" onClick={handleViewAllProperties}>View All Properties</Button>
                    </div>
                </div>
            </section>

            {/* Land Listings Section */}
            <section className="py-24 bg-neutral/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
                                Verified Land Listings
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl">
                                Secure land plots with verified documentation
                            </p>
                        </div>
                        <Button variant="outline" className="hidden sm:flex border-teal-600 text-teal-700 hover:bg-teal-50" onClick={handleViewAllLands}>View All Lands</Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {landListings.map((land, index) => (
                            <LandCard key={land.id} land={land} index={index} />
                        ))}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Button variant="outline" className="w-full border-teal-600 text-teal-700" onClick={handleViewAllLands}>View All Lands</Button>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
                            How It Works
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Get started in four simple steps
                        </p>
                    </div>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {howItWorks.map((item, index) => (
                            <motion.div
                                key={index}
                                className="relative group"
                                variants={stepVariants}
                                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <motion.div
                                        className="w-20 h-20 bg-primary text-white rounded-2xl flex items-center justify-center text-3xl font-bold mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300"
                                        whileHover={{
                                            rotate: [0, 5, -5, 0],
                                            transition: { duration: 0.5 }
                                        }}
                                    >
                                        {item.step}
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-secondary mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                                {index < howItWorks.length - 1 && (
                                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-primary/20 -translate-x-1/2 z-[-1]" />
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-neutral/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
                            Trusted by Ghanaians
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                variants={testimonialVariants}
                                initial="hidden"
                                whileInView="visible"
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            >
                                <Card className="h-full bg-white border-none shadow-md hover:shadow-xl transition-shadow">
                                    <CardContent className="p-8 flex flex-col h-full">
                                        <div className="flex mb-4 text-warning">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 fill-current" />
                                            ))}
                                        </div>
                                        <p className="text-gray-600 mb-6 italic flex-grow">&quot;{testimonial.content}&quot;</p>
                                        <div className="mt-auto">
                                            <p className="font-bold text-secondary">{testimonial.name}</p>
                                            <p className="text-sm text-primary">{testimonial.role}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stakeholders Section - Redesigned */}
            <section id="stakeholders" className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
                            Join ANYIGBA Today
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Whether you&apos;re buying or selling property, we have the right tools for you
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {stakeholders.map((stakeholder, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="relative group rounded-3xl overflow-hidden shadow-2xl"
                            >
                                <div className="absolute inset-0">
                                    <img
                                        src={stakeholder.image}
                                        alt={stakeholder.role}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                                </div>

                                <div className="relative p-8 sm:p-12 h-full flex flex-col justify-end">
                                    <div className={`w-16 h-16 rounded-2xl ${stakeholder.color} bg-white flex items-center justify-center mb-6 shadow-lg`}>
                                        <stakeholder.icon className="w-8 h-8" />
                                    </div>

                                    <h3 className="text-3xl font-bold text-white mb-4">{stakeholder.role}</h3>
                                    <p className="text-gray-200 text-lg mb-8">{stakeholder.description}</p>

                                    <ul className="space-y-3 mb-8">
                                        {stakeholder.benefits.map((benefit, i) => (
                                            <li key={i} className="flex items-center text-gray-300">
                                                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link to={`/register?role=${stakeholder.role.toLowerCase()}`}>
                                        <Button className={`w-full py-6 text-lg ${stakeholder.buttonColor} border-none`}>
                                            Join as {stakeholder.role}
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-24 bg-gradient-to-br from-primary to-teal-800 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl sm:text-5xl font-bold mb-8 leading-tight">
                            Ready to Transform Your <br />Property Transactions?
                        </h2>
                        <p className="text-xl mb-12 text-teal-50 max-w-2xl mx-auto">
                            Join thousands of users who trust ANYIGBA for secure, transparent land management.
                        </p>
                        <Link to="/register">
                            <Button
                                size="lg"
                                variant="secondary"
                                className="text-lg px-10 py-7 bg-white text-primary hover:bg-gray-50 shadow-2xl hover:scale-105 transition-transform"
                                onClick={handleGetStarted}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Get Started Today
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            <NewsletterSection />

            <Footer />
        </div >
    )
}