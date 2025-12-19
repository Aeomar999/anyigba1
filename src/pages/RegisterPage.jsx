import { useSearchParams, useNavigate } from 'react-router-dom'
import RegistrationLayout from '../components/auth/RegistrationLayout'
import BuyerRegistration from '../components/auth/BuyerRegistration'
import SellerRegistration from '../components/auth/SellerRegistration'
import SurveyorRegistration from '../components/auth/SurveyorRegistration'
import { Button } from '../components/ui/Button'
import { User, Briefcase, Map } from 'lucide-react'

export default function RegisterPage() {
    const [searchParams] = useSearchParams()
    const role = searchParams.get('role')
    const navigate = useNavigate()

    // Configuration for each role
    const config = {
        buyer: {
            title: "Find Your Perfect Land",
            subtitle: "Join thousands of buyers finding verified lands with complete peace of mind.",
            component: <BuyerRegistration />
        },
        seller: {
            title: "Sell with Confidence",
            subtitle: "List your properties on Ghana's most trusted platform and reach serious buyers.",
            component: <SellerRegistration />
        },
        surveyor: {
            title: "Professional Partner",
            subtitle: "Complete your professional profile to start receiving survey tasks.",
            component: <SurveyorRegistration />
        }
    }

    // If no role selected, show selection screen
    if (!role || !config[role]) {
        return (
            <RegistrationLayout role="default" title="Join Anyigba" subtitle="Select your account type to get started.">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">I want to...</h2>

                    <button
                        onClick={() => navigate('/register?role=buyer')}
                        className="w-full p-6 text-left border-2 border-gray-200 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">Buy Land</h3>
                                <p className="text-sm text-gray-500">Browse verified listings and make secure purchases</p>
                            </div>
                        </div>
                    </button>

                    <button
                        onClick={() => navigate('/register?role=seller')}
                        className="w-full p-6 text-left border-2 border-gray-200 rounded-2xl hover:border-teal-600 hover:bg-teal-50 transition-all group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">Sell Land</h3>
                                <p className="text-sm text-gray-500">List properties and manage survey requests</p>
                            </div>
                        </div>
                    </button>

                    <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                        <p className="text-sm text-gray-500 mb-4">Are you a professional surveyor?</p>
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => navigate('/register?role=surveyor')}
                        >
                            <Map className="w-4 h-4 mr-2" />
                            Complete Surveyor Profile
                        </Button>
                    </div>
                </div>
            </RegistrationLayout>
        )
    }

    return (
        <RegistrationLayout role={role} title={config[role].title} subtitle={config[role].subtitle}>
            {config[role].component}
        </RegistrationLayout>
    )
}
