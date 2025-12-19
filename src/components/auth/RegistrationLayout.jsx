import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

export default function RegistrationLayout({ children, title, subtitle, role }) {
    const bgColors = {
        buyer: 'bg-primary',
        seller: 'bg-teal-700',
        surveyor: 'bg-neutral-800',
        default: 'bg-primary'
    }

    const bgImage = {
        buyer: 'url("https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80")',
        seller: 'url("https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1296&q=80")',
        surveyor: 'url("https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80")',
        default: 'none'
    }

    const activeColor = bgColors[role] || bgColors.default
    const activeImage = bgImage[role] || bgImage.default

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50">
            {/* Left Side - Visuals */}
            <motion.div
                className={`hidden lg:flex lg:w-1/3 xl:w-2/5 relative overflow-hidden ${activeColor} text-white p-12 flex-col justify-between`}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div
                    className="absolute inset-0 z-0 opacity-20 mix-blend-overlay"
                    style={{
                        backgroundImage: activeImage,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                />

                {/* Overlay Gradient */}
                <div className={`absolute inset-0 z-10 bg-gradient-to-b from-transparent to-black/50`} />

                <div className="relative z-20">
                    <Link to="/" className="inline-block">
                        <span className="text-3xl font-bold tracking-tight">ANYIGBA</span>
                    </Link>
                </div>

                <div className="relative z-20 space-y-6">
                    <h1 className="text-4xl font-bold leading-tight">
                        {title || "Join Anyigba Today"}
                    </h1>
                    <p className="text-lg text-white/80 max-w-md">
                        {subtitle || "Create your account to start your journey with Ghana's most trusted land administration platform."}
                    </p>
                </div>

                <div className="relative z-20 text-sm text-white/60">
                    &copy; {new Date().getFullYear()} Anyigba Platform. All rights reserved.
                </div>
            </motion.div>

            {/* Right Side - Form */}
            <div className="flex-1 flex flex-col relative">
                <div className="absolute top-6 left-6 lg:hidden">
                    <Link to="/" className="text-2xl font-bold text-primary">ANYIGBA</Link>
                </div>

                <div className="absolute top-6 right-6">
                    <Link to="/login" className="text-sm font-medium text-primary hover:text-primary/80">
                        Already have an account? Sign in
                    </Link>
                </div>

                <div className="flex-1 flex items-center justify-center p-6 sm:p-12 lg:p-24 overflow-y-auto">
                    <div className="w-full max-w-xl space-y-8">
                        <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Home
                        </Link>

                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}
