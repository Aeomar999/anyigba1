import { useState } from 'react'
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../ui/Card'
import { Button } from '../ui/Button'

const InquiryTimelineChart = ({ data }) => {
    const [timeRange, setTimeRange] = useState('30d')

    if (!data || data.length === 0) return null

    // Filter data based on time range (mock implementation)
    const filteredData = timeRange === '7d' ? data.slice(-7) : data

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-4 border border-gray-100 shadow-xl rounded-xl">
                    <p className="font-bold text-gray-800 mb-2">{payload[0].payload.displayDate}</p>
                    {payload.map((entry, index) => (
                        <div key={index} className="flex items-center gap-2 mb-1">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: entry.color }}
                            />
                            <span className="text-sm text-gray-600">
                                {entry.name}: <span className="font-bold text-gray-900">{entry.value}</span>
                            </span>
                        </div>
                    ))}
                    <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500">
                            Conversion: <span className="font-bold text-emerald-600">{payload[0].payload.conversion}%</span>
                        </p>
                    </div>
                </div>
            )
        }
        return null
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <Card className="h-full border-none shadow-md hover:shadow-lg transition-all duration-300">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="text-lg font-bold text-gray-800">Inquiry & Engagement</CardTitle>
                            <CardDescription>Track views and inquiries over time</CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant={timeRange === '7d' ? 'primary' : 'ghost'}
                                size="sm"
                                onClick={() => setTimeRange('7d')}
                                className="text-xs h-8"
                            >
                                7 Days
                            </Button>
                            <Button
                                variant={timeRange === '30d' ? 'primary' : 'ghost'}
                                size="sm"
                                onClick={() => setTimeRange('30d')}
                                className="text-xs h-8"
                            >
                                30 Days
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={filteredData}
                                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                            >
                                <defs>
                                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#9CA3AF" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#9CA3AF" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorInquiries" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#208C82" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#208C82" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="displayDate"
                                    tick={{ fontSize: 12, fill: '#6b7280' }}
                                    axisLine={false}
                                    tickLine={false}
                                    minTickGap={30}
                                />
                                <YAxis
                                    tick={{ fontSize: 12, fill: '#6b7280' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#9ca3af', strokeWidth: 1, strokeDasharray: '5 5' }} />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Area
                                    type="monotone"
                                    dataKey="views"
                                    name="Views"
                                    stroke="#9CA3AF"
                                    fillOpacity={1}
                                    fill="url(#colorViews)"
                                    strokeWidth={2}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="inquiries"
                                    name="Inquiries"
                                    stroke="#208C82"
                                    fillOpacity={1}
                                    fill="url(#colorInquiries)"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default InquiryTimelineChart
