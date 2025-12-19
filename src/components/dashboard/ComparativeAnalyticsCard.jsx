import PropTypes from 'prop-types'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card'
import { TrendingUp, TrendingDown, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '../ui/Button'
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts'

export default function ComparativeAnalyticsCard({
    title,
    currentValue,
    previousValue,
    data,
    color = '#208C82',
    onDrillDown
}) {
    // Calculate percentage change
    const percentageChange = previousValue !== 0
        ? ((currentValue - previousValue) / previousValue * 100).toFixed(1)
        : 0

    const isPositive = percentageChange >= 0

    // State for drill-down functionality
    const [isExpanded, setIsExpanded] = useState(false)

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    }

    // Toggle expanded view
    const toggleExpand = () => {
        setIsExpanded(!isExpanded)
    }

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-xl border border-white/30 ring-1 ring-black/10 text-xs" role="tooltip" aria-live="polite">
                    <p className="font-bold text-secondary mb-1">{label}</p>
                    <p className="text-primary font-medium">
                        {payload[0].value}
                    </p>
                </div>
            );
        }
        return null;
    };

    CustomTooltip.propTypes = {
        active: PropTypes.bool,
        payload: PropTypes.array,
        label: PropTypes.string,
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="h-full"
        >
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group" hoverEffect={false}>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                    <div>
                        <CardTitle className="text-lg font-bold text-secondary">{title}</CardTitle>
                        <CardDescription className="text-sm mt-1 text-gray-500">
                            {isPositive ? 'Increased' : 'Decreased'} from last period
                        </CardDescription>
                    </div>
                    {onDrillDown && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 rounded-full hover:bg-gray-100 focus:ring-2 focus:ring-primary/30 focus:ring-offset-1"
                            onClick={() => onDrillDown(title)}
                            aria-label={`Drill down into ${title} data`}
                        >
                            <ChevronRight className="h-4 w-4 text-gray-500" />
                        </Button>
                    )}
                </CardHeader>
                <CardContent>
                    <div className="flex items-end justify-between mb-5">
                        <div>
                            <p className="text-3xl font-bold text-secondary tracking-tight">{currentValue}</p>
                            <div className="flex items-center mt-2 bg-gray-50 rounded-lg px-2.5 py-1.5 w-fit">
                                {isPositive ? (
                                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" aria-hidden="true" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" aria-hidden="true" />
                                )}
                                <span className={`text-sm font-bold ${isPositive ? 'text-green-700' : 'text-red-700'}`}>
                                    {isPositive ? '+' : ''}{percentageChange}%
                                </span>
                                <span className="text-xs text-gray-500 ml-2 font-medium">vs last period</span>
                            </div>
                        </div>
                        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-sm`} style={{ backgroundColor: `${color}15` }}>
                            <TrendingUp className="h-6 w-6" style={{ color: color }} aria-hidden="true" />
                        </div>
                    </div>

                    {/* Recharts Bar Chart with enhanced styling */}
                    <div className="h-[120px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart 
                                data={data}
                                margin={{ top: 10, right: 5, left: -15, bottom: 0 }}
                                accessibilityLayer
                            >
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 11, fill: '#6b7280' }}
                                    dy={10}
                                    accessibilityLayer
                                />
                                <Bar 
                                    dataKey="value" 
                                    radius={[4, 4, 4, 4]}
                                    name={title}
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={color}
                                            fillOpacity={0.3 + (index / data.length) * 0.7}
                                            aria-label={`${entry.name}: ${entry.value}`}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Expandable details section with improved styling */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                                role="region"
                                aria-labelledby={`details-${title.replace(/\s+/g, '-')}`}
                            >
                                <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                                    <h4 
                                        id={`details-${title.replace(/\s+/g, '-')}`}
                                        className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3"
                                    >
                                        Detailed Breakdown
                                    </h4>
                                    {data.map((item, index) => (
                                        <div key={index} className="flex items-center justify-between group">
                                            <span className="text-sm text-gray-600 font-medium group-hover:text-secondary transition-colors">{item.name}</span>
                                            <div className="flex items-center flex-1 mx-4">
                                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                                    <motion.div
                                                        className="h-full rounded-full"
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(item.value / Math.max(...data.map(d => d.value))) * 100}%` }}
                                                        transition={{ duration: 0.5, delay: 0.1 }}
                                                        style={{ backgroundColor: color }}
                                                        aria-hidden="true"
                                                    />
                                                </div>
                                            </div>
                                            <span className="text-sm font-bold text-secondary">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Expand/Collapse button with improved accessibility */}
                    <div className="mt-4 flex justify-center">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-gray-500 hover:text-primary hover:bg-transparent p-0 h-auto font-medium flex items-center gap-1 focus:ring-2 focus:ring-primary/30 focus:ring-offset-1 rounded-md"
                            onClick={toggleExpand}
                            aria-expanded={isExpanded}
                            aria-controls={`details-${title.replace(/\s+/g, '-')}`}
                        >
                            {isExpanded ? (
                                <>
                                    Show Less <ChevronUp className="h-3 w-3" aria-hidden="true" />
                                </>
                            ) : (
                                <>
                                    View Details <ChevronDown className="h-3 w-3" aria-hidden="true" />
                                </>
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

ComparativeAnalyticsCard.propTypes = {
    title: PropTypes.string.isRequired,
    currentValue: PropTypes.number.isRequired,
    previousValue: PropTypes.number.isRequired,
    data: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string.isRequired,
        value: PropTypes.number.isRequired
    })).isRequired,
    color: PropTypes.string,
    onDrillDown: PropTypes.func
}