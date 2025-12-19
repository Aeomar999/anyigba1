import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card'
import { Building, Info } from 'lucide-react'

/**
 * PropertyTypeChart Component
 * Displays property type distribution using a horizontal bar chart
 * Based on ANYIGBA_Buyer_Dashboard_Charts_Guide.md (lines 144-229)
 */
export default function PropertyTypeChart({ data, onTypeClick }) {
    // Color palette for different property types
    const COLORS = {
        'Residential Land': '#208C82',
        'Commercial Land': '#E6815F',
        'Mixed-Use': '#F59E0B',
        'Industrial': '#8B5CF6',
        'Agricultural': '#10B981',
    }

    // Custom tooltip
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload
            return (
                <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                    <p className="font-bold text-gray-800 mb-2">
                        {data.name}
                    </p>
                    <div className="space-y-1">
                        <p className="text-sm text-gray-600">
                            <span className="font-semibold text-gray-900">{data.value}</span> properties
                        </p>
                        <p className="text-sm text-gray-600">
                            <span className="font-semibold text-gray-900">{data.percentage}%</span> of total portfolio
                        </p>
                        <div className="pt-2 mt-2 border-t border-gray-100">
                            <p className="text-xs text-gray-500">Click to filter by this property type</p>
                        </div>
                    </div>
                </div>
            )
        }
        return null
    }

    CustomTooltip.propTypes = {
        active: PropTypes.bool,
        payload: PropTypes.array,
    }

    // Custom label for bars
    const CustomLabel = (props) => {
        const { x, y, width, value, payload } = props

        if (x === undefined || y === undefined || width === undefined || !payload) {
            return null
        }

        return (
            <text
                x={x + width + 8}
                y={y + 12}
                fill="#6b7280"
                fontSize={12}
                fontWeight={600}
            >
                {value} ({payload.percentage}%)
            </text>
        )
    }

    CustomLabel.propTypes = {
        x: PropTypes.number,
        y: PropTypes.number,
        width: PropTypes.number,
        value: PropTypes.number,
        payload: PropTypes.object,
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-full"
        >
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg font-bold text-secondary flex items-center gap-2">
                                <Building className="h-5 w-5 text-primary" />
                                Property Type Distribution
                            </CardTitle>
                            <CardDescription className="text-sm mt-1 text-gray-500">
                                Breakdown of your properties by type
                            </CardDescription>
                        </div>
                        <div className="group relative">
                            <Info className="h-4 w-4 text-gray-400 cursor-help" />
                            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-64 bg-gray-800 text-white text-xs rounded-lg p-3 z-10">
                                <p>Your property portfolio composition. Click on any bar to filter your listings by that property type.</p>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={data}
                                layout="vertical"
                                margin={{ top: 10, right: 80, left: 0, bottom: 10 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#374151', fontWeight: 500 }}
                                    width={120}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                                <Bar
                                    dataKey="value"
                                    radius={[0, 6, 6, 0]}
                                    animationDuration={1000}
                                    animationEasing="ease-out"
                                    label={<CustomLabel />}
                                    onClick={(data) => onTypeClick && onTypeClick(data.name)}
                                    style={{ cursor: onTypeClick ? 'pointer' : 'default' }}
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[entry.name] || '#208C82'}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

PropertyTypeChart.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            value: PropTypes.number.isRequired,
            percentage: PropTypes.number.isRequired,
        })
    ).isRequired,
    onTypeClick: PropTypes.func,
}
