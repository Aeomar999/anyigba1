import { Link } from 'react-router-dom'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-secondary text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="col-span-1">
                        <h3 className="text-2xl font-bold text-primary mb-4">ANYIGBA</h3>
                        <p className="text-gray-300 text-sm">
                            Secure land transactions, simplified. Your trusted platform for property management.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#features" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a href="#how-it-works" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    How It Works
                                </a>
                            </li>
                            <li>
                                <a href="#stakeholders" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    For Stakeholders
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/login" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <a href="#contact" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#privacy" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#terms" className="text-gray-300 hover:text-primary text-sm transition-colors">
                                    Terms of Service
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} ANYIGBA. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
