
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend
} from 'recharts'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'

const ActiveListingsPieChart = ({ data }) => {
    if (!data || data.length === 0) return null

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-lg">
                    <div className="flex items-center gap-2">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: payload[0].payload.color }}
                        />
                        <span className="font-medium text-gray-800">{payload[0].name}</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">
                        Count: <span className="font-bold text-gray-900">{payload[0].value}</span>
                    </p>
                </div>
            )
        }
        return null
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <Card className="h-full border-none shadow-md hover:shadow-lg transition-all duration-300">
                <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-800">Portfolio Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend
                                    verticalAlign="bottom"
                                    height={36}
                                    iconType="circle"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mb-8">
                            <p className="text-3xl font-bold text-gray-900">
                                {data.reduce((acc, curr) => acc + curr.value, 0)}
                            </p>
                            <p className="text-xs text-gray-500 uppercase font-medium">Total</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default ActiveListingsPieChart
