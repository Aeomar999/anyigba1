import PropTypes from 'prop-types'
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Legend,
    LineChart,
    Line,
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis
} from 'recharts'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card'
import { ChevronRight, MoreHorizontal } from 'lucide-react'
import { Button } from '../ui/Button'

export default function AnalyticsCard({
    title,
    data,
    type = 'area',
    color = '#208C82',
    description,
    onDrillDown
}) {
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

    const chartVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                delay: 0.2,
                duration: 0.5,
                ease: "easeOut"
            }
        }
    }

    // Colors for pie charts with WCAG compliant contrast
    const COLORS = ['#208C82', '#E6815F', '#F59E0B', '#8B5CF6', '#10B981', '#EF4444', '#06B6D4', '#8B5CF6']

    // Custom tooltip component with improved accessibility
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/30 ring-1 ring-black/10" role="tooltip" aria-live="polite">
                    <p className="font-bold text-secondary mb-2 text-sm">{label}</p>
                    {payload.map((entry, index) => (
                        <div key={index} className="flex items-center gap-2 mb-1 last:mb-0">
                            <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: entry.color }} 
                                aria-hidden="true"
                            />
                            <p className="text-sm font-medium text-gray-700">
                                <span className="sr-only">{entry.name}: </span>
                                <span className="font-bold">{entry.value}</span>
                            </p>
                        </div>
                    ))}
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

    // Format data for different chart types
    const formatData = (data) => {
        if (type === 'radar') {
            // For radar charts, we need to add a 'fullMark' property
            return data.map(item => ({
                ...item,
                fullMark: Math.max(...data.map(d => d.value)) * 1.2
            }));
        }
        return data;
    };

    const formattedData = formatData(data);

    // Enhanced legend formatter for better accessibility
    const renderLegend = (props) => {
        const { payload } = props;
        return (
            <ul className="flex flex-col gap-2">
                {payload.map((entry, index) => (
                    <li key={`item-${index}`} className="flex items-center text-sm">
                        <div 
                            className="w-3 h-3 rounded-full mr-2" 
                            style={{ backgroundColor: entry.color }}
                            aria-hidden="true"
                        />
                        <span className="text-gray-700 font-medium">{entry.value}</span>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="h-full"
        >
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group" hoverEffect={false}>
                <CardHeader className="flex flex-row items-start justify-between pb-3">
                    <div>
                        <CardTitle className="text-lg font-bold text-secondary">{title}</CardTitle>
                        {description && (
                            <CardDescription className="text-sm mt-1 text-gray-500">
                                {description}
                            </CardDescription>
                        )}
                    </div>
                    <div className="flex gap-1">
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
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 rounded-full hover:bg-gray-100 focus:ring-2 focus:ring-primary/30 focus:ring-offset-1"
                            aria-label={`More options for ${title}`}
                        >
                            <MoreHorizontal className="h-4 w-4 text-gray-500" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <motion.div
                        className="h-[280px] w-full mt-2"
                        variants={chartVariants}
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            {type === 'area' ? (
                                <AreaChart 
                                    data={data} 
                                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    accessibilityLayer
                                >
                                    <defs>
                                        <linearGradient id={`color${title}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        dy={10}
                                        accessibilityLayer
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        accessibilityLayer
                                    />
                                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '4 4' }} />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke={color}
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill={`url(#color${title})`}
                                        activeDot={{ 
                                            r: 6, 
                                            strokeWidth: 0, 
                                            fill: color, 
                                            stroke: '#fff',
                                            ariaLabel: "Data point"
                                        }}
                                        name={title}
                                    />
                                </AreaChart>
                            ) : type === 'bar' ? (
                                <BarChart 
                                    data={data} 
                                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    accessibilityLayer
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        dy={10}
                                        accessibilityLayer
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        accessibilityLayer
                                    />
                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                                    <Bar
                                        dataKey="value"
                                        fill={color}
                                        radius={[6, 6, 0, 0]}
                                        animationDuration={1000}
                                        animationEasing="ease-out"
                                        name={title}
                                    >
                                        {data.map((entry, index) => (
                                            <Cell 
                                                key={`cell-${index}`} 
                                                fill={color} 
                                                fillOpacity={0.8 + (index / data.length) * 0.2}
                                                aria-label={`${entry.name}: ${entry.value}`}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            ) : type === 'line' ? (
                                <LineChart 
                                    data={data} 
                                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    accessibilityLayer
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        dy={10}
                                        accessibilityLayer
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        accessibilityLayer
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke={color}
                                        strokeWidth={3}
                                        dot={{ 
                                            r: 4, 
                                            fill: '#fff', 
                                            stroke: color, 
                                            strokeWidth: 2,
                                            ariaLabel: "Data point"
                                        }}
                                        activeDot={{ 
                                            r: 6, 
                                            strokeWidth: 0, 
                                            fill: color,
                                            ariaLabel: "Active data point"
                                        }}
                                        name={title}
                                    />
                                </LineChart>
                            ) : type === 'radar' ? (
                                <RadarChart 
                                    cx="50%" 
                                    cy="50%" 
                                    outerRadius="70%" 
                                    data={formattedData}
                                    accessibilityLayer
                                >
                                    <PolarGrid stroke="#e5e7eb" />
                                    <PolarAngleAxis 
                                        dataKey="name" 
                                        tick={{ fill: '#6b7280', fontSize: 12 }} 
                                        accessibilityLayer
                                    />
                                    <PolarRadiusAxis 
                                        angle={30} 
                                        domain={[0, 'auto']} 
                                        tick={false} 
                                        axisLine={false} 
                                        accessibilityLayer
                                    />
                                    <Radar
                                        name={title}
                                        dataKey="value"
                                        stroke={color}
                                        strokeWidth={2}
                                        fill={color}
                                        fillOpacity={0.4}
                                        aria-label={`${title} radar chart`}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                </RadarChart>
                            ) : (
                                // Pie Chart
                                <PieChart accessibilityLayer>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        nameKey="name"
                                        aria-label={`${title} pie chart`}
                                    >
                                        {data.map((entry, index) => (
                                            <Cell 
                                                key={`cell-${index}`} 
                                                fill={COLORS[index % COLORS.length]} 
                                                stroke="none"
                                                aria-label={`${entry.name}: ${entry.value}`}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend 
                                        content={renderLegend}
                                        layout="vertical"
                                        verticalAlign="middle"
                                        align="right"
                                    />
                                </PieChart>
                            )}
                        </ResponsiveContainer>
                    </motion.div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

AnalyticsCard.propTypes = {
    title: PropTypes.string.isRequired,
    data: PropTypes.arrayOf(PropTypes.object).isRequired,
    type: PropTypes.oneOf(['area', 'bar', 'pie', 'line', 'radar']),
    color: PropTypes.string,
    description: PropTypes.string,
    onDrillDown: PropTypes.func
}