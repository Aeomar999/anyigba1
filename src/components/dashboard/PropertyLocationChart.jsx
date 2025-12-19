import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card'
import { MapPin } from 'lucide-react'

/**
 * PropertyLocationChart Component
 * Displays saved properties distribution by location using a donut chart
 * Based on ANYIGBA_Buyer_Dashboard_Charts_Guide.md (lines 41-141)
 */
export default function PropertyLocationChart({ data, onLocationClick }) {
    // Color palette for different locations
    const COLORS = ['#208C82', '#E6815F', '#F59E0B', '#8B5CF6', '#10B981', '#EF4444']

    // Custom tooltip
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/30 ring-1 ring-black/10">
                    <p className="font-bold text-secondary mb-2 text-sm flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {payload[0].name}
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
    }

    // Custom legend
    const renderLegend = (props) => {
        const { payload } = props
        return (
            <ul className="flex flex-col gap-3 mt-4">
                {payload.map((entry, index) => (
                    <li
                        key={`item-${index}`}
                        className="flex items-center justify-between text-sm cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                        onClick={() => onLocationClick && onLocationClick(entry.value)}
                    >
                        <div className="flex items-center gap-2">
                            <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: entry.color }}
                            />
                            <span className="text-gray-700 font-medium">{entry.value}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-gray-500 text-xs">{entry.payload.value} props</span>
                            <span className="font-bold text-primary">{entry.payload.percentage}%</span>
                        </div>
                    </li>
                ))}
            </ul>
        )
    }

    renderLegend.propTypes = {
        payload: PropTypes.array,
    }

    // Custom label for pie slices
    const renderLabel = (entry) => {
        return `${entry.percentage}%`
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full"
        >
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                    <CardTitle className="text-lg font-bold text-secondary flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        Properties by Location
                    </CardTitle>
                    <CardDescription className="text-sm mt-1 text-gray-500">
                        Geographic distribution of your saved properties
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="45%"
                                    labelLine={false}
                                    label={renderLabel}
                                    outerRadius={80}
                                    innerRadius={50}
                                    paddingAngle={5}
                                    dataKey="value"
                                    animationBegin={0}
                                    animationDuration={800}
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                            stroke="none"
                                            style={{ cursor: onLocationClick ? 'pointer' : 'default' }}
                                            onClick={() => onLocationClick && onLocationClick(entry.name)}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend
                                    content={renderLegend}
                                    layout="horizontal"
                                    verticalAlign="bottom"
                                    align="center"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

PropertyLocationChart.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            value: PropTypes.number.isRequired,
            percentage: PropTypes.number.isRequired,
        })
    ).isRequired,
    onLocationClick: PropTypes.func,
}
