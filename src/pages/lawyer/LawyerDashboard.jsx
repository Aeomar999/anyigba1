import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardLayout from '../../layouts/DashboardLayout'
import {
    FileText,
    Shield,
    Clock,
    AlertCircle,
    ArrowRight
} from 'lucide-react'
import { Card, CardContent } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'

export default function LawyerDashboard() {
    const navigate = useNavigate()

    // Mock Data
    const stats = [
        { title: 'Pending Reviews', value: '12', icon: Clock, change: '+2', color: 'text-amber-600', bg: 'bg-amber-100' },
        { title: 'Validated Lands', value: '45', icon: Shield, change: '+5', color: 'text-emerald-600', bg: 'bg-emerald-100' },
        { title: 'Issues Flagged', value: '3', icon: AlertCircle, change: '-1', color: 'text-rose-600', bg: 'bg-rose-100' },
        { title: 'Total Processed', value: '128', icon: FileText, change: '+8', color: 'text-blue-600', bg: 'bg-blue-100' }
    ]

    const recentTasks = [
        { id: 1, land: 'Plot 45, East Legon', type: 'Legalization', status: 'Pending', date: '2023-10-25', priority: 'High' },
        { id: 2, land: '10 Acres, Aburi', type: 'Validation', status: 'In Progress', date: '2023-10-24', priority: 'Medium' },
        { id: 3, land: 'Commercial Plot, Tema', type: 'Document Review', status: 'Pending', date: '2023-10-23', priority: 'High' },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <DashboardLayout role="lawyer">
            <motion.div
                className="space-y-8"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Header */}
                <div className="flex justify-between items-end">
                    <motion.div variants={itemVariants}>
                        <h1 className="text-3xl font-bold text-gray-900">Legal Dashboard</h1>
                        <p className="text-gray-500 mt-1">Manage land legalizations and document validations</p>
                    </motion.div>
                </div>

                {/* Stats Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                                        <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                                    </div>
                                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-xs">
                                    <span className={stat.change.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}>
                                        {stat.change} this week
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Tasks List */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <Card className="h-full">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="text-lg font-bold text-gray-900">Priority Legal Tasks</h2>
                                <Button variant="ghost" className="text-primary" onClick={() => navigate('/lawyer/tasks')}>
                                    View All
                                </Button>
                            </div>
                            <CardContent className="p-0">
                                <div className="divide-y divide-gray-100">
                                    {recentTasks.map((task) => (
                                        <div key={task.id} className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between group cursor-pointer" onClick={() => navigate(`/lawyer/tasks/${task.id}`)}>
                                            <div className="flex items-center gap-4">
                                                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${task.type === 'Legalization' ? 'bg-indigo-100 text-indigo-600' : 'bg-teal-100 text-teal-600'}`}>
                                                    {task.type === 'Legalization' ? <FileText className="h-5 w-5" /> : <Shield className="h-5 w-5" />}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{task.land}</h4>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-xs text-gray-500">{task.type}</span>
                                                        <span className="text-gray-300">•</span>
                                                        <span className="text-xs text-gray-500">Assignee: Admin</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <Badge variant={task.priority === 'High' ? 'destructive' : 'secondary'}>
                                                    {task.priority} Priority
                                                </Badge>
                                                <Badge variant="outline" className={task.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-blue-50 text-blue-700 border-blue-200'}>
                                                    {task.status}
                                                </Badge>
                                                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-primary" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Quick Activity / Notifications */}
                    <motion.div variants={itemVariants}>
                        <Card className="h-full bg-gradient-to-br from-neutral-900 to-neutral-800 text-white border-none">
                            <CardContent className="p-6">
                                <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                                    <Shield className="h-5 w-5 text-emerald-400" />
                                    System Status
                                </h2>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-3">
                                        <div className="h-2 w-2 mt-2 rounded-full bg-emerald-400 animate-pulse" />
                                        <div>
                                            <p className="font-medium text-sm">Land Registry API</p>
                                            <p className="text-xs text-gray-400 mt-1">Connected & Syncing</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="h-2 w-2 mt-2 rounded-full bg-emerald-400 animate-pulse" />
                                        <div>
                                            <p className="font-medium text-sm">Document Verification</p>
                                            <p className="text-xs text-gray-400 mt-1">Operational</p>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-gray-700/50 mt-6">
                                        <h3 className="font-bold text-sm mb-3 text-gray-200">Pending Actions</h3>
                                        <ul className="space-y-3 text-sm text-gray-300">
                                            <li className="flex justify-between">
                                                <span>To Legalize</span>
                                                <span className="text-white font-bold">8</span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span>To Validate</span>
                                                <span className="text-white font-bold">4</span>
                                            </li>
                                        </ul>
                                        <Button className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white border-none">
                                            Start Processing
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </motion.div>
        </DashboardLayout>
    )
}
