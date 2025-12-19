import PropTypes from 'prop-types'

import { Card, CardContent } from '../ui/Card'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function StatCard({
    label,
    value,
    icon: Icon,
    trend,
    trendValue,
    data,
    color = "#208C82"
}) {
    const isPositive = trend === 'up'

    // Default data if none provided (for visual placeholder)
    const chartData = data || [
        { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 },
        { value: 18 }, { value: 25 }, { value: 22 }, { value: 30 }
    ]

    return (
        <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 group" hoverEffect={true}>
            <CardContent className="p-6 relative">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full opacity-5" style={{ backgroundColor: color }} aria-hidden="true" />

                <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-2xl bg-opacity-10 flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
                        <Icon className="h-6 w-6" style={{ color: color }} aria-hidden="true" />
                    </div>
                    {trendValue && (
                        <div className={`flex items-center px-2.5 py-1.5 rounded-full text-xs font-bold ${isPositive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                            {isPositive ? <ArrowUpRight className="h-3 w-3 mr-1" aria-hidden="true" /> : <ArrowDownRight className="h-3 w-3 mr-1" aria-hidden="true" />}
                            {trendValue}
                        </div>
                    )}
                </div>

                <div className="space-y-1 relative z-10">
                    <h3 className="text-3xl font-bold text-secondary tracking-tight">{value}</h3>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{label}</p>
                </div>

                {/* Mini Sparkline Chart with enhanced styling */}
                <div className="h-16 mt-4 -mx-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartData}
                            margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
                            accessibilityLayer
                        >
                            <defs>
                                <linearGradient id={`gradient-${label}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke={color}
                                strokeWidth={2}
                                fill={`url(#gradient-${label})`}
                                activeDot={{
                                    r: 4,
                                    strokeWidth: 0,
                                    fill: color,
                                    stroke: '#fff',
                                    ariaLabel: "Data point"
                                }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}

StatCard.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    icon: PropTypes.elementType.isRequired,
    trend: PropTypes.oneOf(['up', 'down']),
    trendValue: PropTypes.string,
    data: PropTypes.array,
    color: PropTypes.string
}