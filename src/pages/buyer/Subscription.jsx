
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import DashboardLayout from '../../layouts/DashboardLayout'
import { ArrowLeft, Star } from 'lucide-react'

export default function Subscription() {
    const navigate = useNavigate()

    return (
        <DashboardLayout role="buyer">
            <div className="space-y-6">
                <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <Star className="h-6 w-6 text-amber-500" /> Upgrade to Premium
                </h1>
                <p>This is a placeholder for the subscription/upgrade page.</p>
            </div>
        </DashboardLayout>
    )
}
