import { MessageSquare, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { useNavigate } from 'react-router-dom'

export default function InquiryHistory({ inquiries }) {
    const navigate = useNavigate()

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'replied': return 'success';
            case 'pending': return 'warning';
            case 'closed': return 'secondary';
            default: return 'default';
        }
    }

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Recent Inquiries
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-xs" onClick={() => navigate('/buyer/requests')}>
                    View All
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-0 divide-y divide-gray-100">
                    {inquiries.slice(0, 4).map(inquiry => (
                        <div key={inquiry.id} className="py-3 first:pt-0 last:pb-0 hover:bg-gray-50 -mx-4 px-4 transition-colors cursor-pointer group" onClick={() => navigate(`/buyer/requests/${inquiry.id}`)}>
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-medium text-sm text-gray-900 group-hover:text-primary transition-colors">{inquiry.propertyName}</h4>
                                <span className="text-xs text-gray-500 flex items-center">
                                    <Calendar className="w-3 h-3 mr-1" />
                                    {inquiry.date}
                                </span>
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-6 rounded-full bg-gray-200 overflow-hidden">
                                        {/* Fallback avatar */}
                                        <div className="h-full w-full flex items-center justify-center text-[10px] font-bold text-gray-500">
                                            {inquiry.agentName.charAt(0)}
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-600">{inquiry.agentName}</span>
                                </div>
                                <Badge variant={getStatusColor(inquiry.status)} className="text-[10px] font-medium h-5">
                                    {inquiry.status}
                                </Badge>
                            </div>
                        </div>
                    ))}
                    {inquiries.length === 0 && (
                        <div className="text-center py-6 text-gray-500">
                            <p className="text-sm">No inquiries yet</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
