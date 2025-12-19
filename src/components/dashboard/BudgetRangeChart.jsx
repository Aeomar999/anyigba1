import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card'
import { DollarSign } from 'lucide-react'

/**
 * BudgetRangeChart Component
 * Displays saved properties distribution across budget ranges using an area chart
 * Based on ANYIGBA_Buyer_Dashboard_Charts_Guide.md (lines 233-370)
 */
export default function BudgetRangeChart({ data }) {
    // Custom tooltip
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/30 ring-1 ring-black/10">
                    <p className="font-bold text-secondary mb-2 text-sm">
                        {label}
                    </p>
                    <div className="space-y-1">
                        <p className="text-sm text-gray-700">
                            <span className="font-bold text-primary">{payload[0].value}</span> properties
                        </p>
                        <p className="text-sm text-gray-700">
                            <span className="font-bold text-primary">{payload[0].payload.percentage}%</span> of total
                        </p>
                    </div>
                </div>
            )
        }
        return null
    }

    CustomTooltip.propTypes = {
        active: PropTypes.bool,
        payload: PropTypes.array,
        label: PropTypes.string,
    }

    // Calculate max value for Y-axis
    const maxValue = Math.max(...data.map(d => d.value))
    const yAxisMax = Math.ceil(maxValue * 1.2)

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full"
        >
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                    <CardTitle className="text-lg font-bold text-secondary flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        Budget Range Analysis
                    </CardTitle>
                    <CardDescription className="text-sm mt-1 text-gray-500">
                        Distribution of saved properties across price ranges
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={data}
                                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                            >
                                <defs>
                                    <linearGradient id="budgetGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#208C82" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#208C82" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 11, fill: '#6b7280' }}
                                    dy={10}
                                    angle={0}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#6b7280' }}
                                    domain={[0, yAxisMax]}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#208C82', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#208C82"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#budgetGradient)"
                                    activeDot={{
                                        r: 6,
                                        strokeWidth: 0,
                                        fill: '#208C82',
                                        stroke: '#fff',
                                    }}
                                    animationDuration={1000}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Summary Stats */}
                    <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
                        <div className="text-center">
                            <p className="text-xs text-gray-500 mb-1">Most Common</p>
                            <p className="text-sm font-bold text-secondary">
                                {data.reduce((max, item) => item.value > max.value ? item : max, data[0]).name}
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="text-xs text-gray-500 mb-1">Total Properties</p>
                            <p className="text-sm font-bold text-primary">
                                {data.reduce((sum, item) => sum + item.value, 0)}
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="text-xs text-gray-500 mb-1">Avg Range</p>
                            <p className="text-sm font-bold text-secondary">
                                {data.filter(d => d.value > 0).length > 0
                                    ? data.reduce((sum, item, _, arr) => sum + item.value / arr.length, 0).toFixed(0)
                                    : '0'
                                } props
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

BudgetRangeChart.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            value: PropTypes.number.isRequired,
            percentage: PropTypes.number.isRequired,
        })
    ).isRequired,
}
