
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import DashboardLayout from '../../layouts/DashboardLayout'
import { ArrowLeft } from 'lucide-react'

export default function SurveyReport() {
    const { taskId } = useParams()
    const navigate = useNavigate()

    return (
        <DashboardLayout role="surveyor">
            <div className="space-y-6">
                <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <h1 className="text-2xl font-bold">Survey Report for Task {taskId}</h1>
                <p>This is a placeholder for the survey report view.</p>
            </div>
        </DashboardLayout>
    )
}
