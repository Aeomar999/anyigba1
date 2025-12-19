import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { Card, CardContent } from '../ui/Card'
import {
    Heart,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Bell,
    Wallet,
} from 'lucide-react'
import { formatCurrency, formatPercentage } from '../../utils/chartDataUtils'

/**
 * DashboardStatsCards Component
 * Displays four key performance indicator cards
 * Based on ANYIGBA_Buyer_Dashboard_Charts_Guide.md (lines 374-516)
 */
export default function DashboardStatsCards({ stats }) {
    const {
        total_saved_properties,
        saved_properties_change,
        average_price,
        budget,
        active_searches,
    } = stats

    const cards = [
        {
            label: 'Properties Saved',
            value: total_saved_properties,
            icon: Heart,
            iconColor: 'text-rose-500',
            iconBg: 'bg-rose-50',
            change: saved_properties_change.change,
            changePercent: saved_properties_change.percentage,
            trend: saved_properties_change.change >= 0 ? 'up' : 'down',
            subtitle: `${saved_properties_change.change >= 0 ? '+' : ''}${saved_properties_change.change} from last month`,
        },
        {
            label: 'Average Price',
            value: formatCurrency(average_price.saved_properties, true),
            icon: DollarSign,
            iconColor: 'text-primary',
            iconBg: 'bg-primary/10',
            change: average_price.difference,
            trend: average_price.difference >= 0 ? 'up' : 'down',
            subtitle: `Market avg: ${formatCurrency(average_price.market_average, true)}`,
        },
        {
            label: 'Budget Allocated',
            value: formatCurrency(budget.allocated, true),
            icon: Wallet,
            iconColor: 'text-amber-600',
            iconBg: 'bg-amber-50',
            subValue: `of ${formatCurrency(budget.total_budget, true)}`,
            progress: budget.percentage,
            subtitle: `${formatCurrency(budget.remaining, true)} remaining`,
        },
        {
            label: 'Active Searches',
            value: active_searches.count,
            icon: Bell,
            iconColor: 'text-blue-600',
            iconBg: 'bg-blue-50',
            subtitle: `${active_searches.alerts_today} new ${active_searches.alerts_today === 1 ? 'alert' : 'alerts'} today`,
        },
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => {
                const Icon = card.icon
                const isPositiveTrend = card.trend === 'up'
                const TrendIcon = isPositiveTrend ? TrendingUp : TrendingDown

                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                        <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                            <CardContent className="p-6">
                                {/* Header with icon */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`h-12 w-12 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                                        <Icon className={`h-6 w-6 ${card.iconColor}`} />
                                    </div>
                                    {card.trend && (
                                        <div
                                            className={`flex items-center gap-1 px-2 py-1 rounded-full ${isPositiveTrend ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                                }`}
                                        >
                                            <TrendIcon className="h-3 w-3" />
                                            <span className="text-xs font-bold">
                                                {card.changePercent ? formatPercentage(card.changePercent, 1) : Math.abs(card.change)}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Label */}
                                <p className="text-sm text-gray-500 font-medium mb-1">{card.label}</p>

                                {/* Value */}
                                <div className="flex items-baseline gap-2 mb-3">
                                    <p className="text-3xl font-bold text-secondary">{card.value}</p>
                                    {card.subValue && (
                                        <p className="text-sm text-gray-500 font-medium">{card.subValue}</p>
                                    )}
                                </div>

                                {/* Progress bar (for budget card) */}
                                {card.progress !== undefined && (
                                    <div className="mb-3">
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-primary to-teal-600 rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${card.progress}%` }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Subtitle */}
                                <p className="text-xs text-gray-500">{card.subtitle}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                )
            })}
        </div>
    )
}

DashboardStatsCards.propTypes = {
    stats: PropTypes.shape({
        total_saved_properties: PropTypes.number.isRequired,
        saved_properties_change: PropTypes.shape({
            current_month: PropTypes.number.isRequired,
            previous_month: PropTypes.number.isRequired,
            change: PropTypes.number.isRequired,
            percentage: PropTypes.number.isRequired,
        }).isRequired,
        average_price: PropTypes.shape({
            saved_properties: PropTypes.number.isRequired,
            market_average: PropTypes.number.isRequired,
            difference: PropTypes.number.isRequired,
        }).isRequired,
        budget: PropTypes.shape({
            allocated: PropTypes.number.isRequired,
            total_budget: PropTypes.number.isRequired,
            percentage: PropTypes.number.isRequired,
            remaining: PropTypes.number.isRequired,
        }).isRequired,
        active_searches: PropTypes.shape({
            count: PropTypes.number.isRequired,
            alerts_today: PropTypes.number.isRequired,
        }).isRequired,
    }).isRequired,
}
