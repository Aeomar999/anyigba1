import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    List,
    MessageSquare,
    DollarSign,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Info
} from 'lucide-react'
import { Card, CardContent } from '../ui/Card'
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '../ui/Modal'
import { Button } from '../ui/Button'
import { formatCurrency } from '../../utils/chartDataUtils'

const SellerStatsCards = ({ stats }) => {
    const [selectedStat, setSelectedStat] = useState(null)

    if (!stats) return null

    const statItems = [
        {
            label: 'Active Listings',
            value: stats.active_listings.current,
            change: `+${stats.active_listings.change}`,
            trend: stats.active_listings.trend,
            icon: List,
            color: 'text-emerald-600',
            bgColor: 'bg-emerald-100',
            subtext: 'from last month',
            details: {
                title: 'Active Listings Overview',
                description: 'This metric tracks the total number of your property listings that are currently active and visible to potential buyers on the platform.',
                breakdown: [
                    { label: 'Current Active', value: stats.active_listings.current },
                    { label: 'Change from Last Month', value: `+${stats.active_listings.change}` },
                    { label: 'Status', value: stats.active_listings.trend === 'up' ? 'Growing' : 'Stable' }
                ],
                insights: [
                    'Active listings receive an average of 15-20 views per week',
                    'Keep your listings updated with fresh photos and descriptions',
                    'Respond quickly to inquiries to maintain high engagement'
                ]
            }
        },
        {
            label: 'Total Inquiries',
            value: stats.total_inquiries.all_time,
            change: `+${stats.total_inquiries.percentage_change}%`,
            trend: stats.total_inquiries.trend,
            icon: MessageSquare,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100',
            subtext: `${stats.total_inquiries.this_month} this month`,
            details: {
                title: 'Inquiry Analytics',
                description: 'Track all buyer inquiries across your listings. This includes questions, viewing requests, and purchase interest.',
                breakdown: [
                    { label: 'All-Time Inquiries', value: stats.total_inquiries.all_time },
                    { label: 'This Month', value: stats.total_inquiries.this_month },
                    { label: 'Growth Rate', value: `+${stats.total_inquiries.percentage_change}%` }
                ],
                insights: [
                    'Average response time impacts conversion rates',
                    'Most inquiries come from mobile users (65%)',
                    'Listings with 5+ photos receive 3x more inquiries'
                ]
            }
        },
        {
            label: 'Portfolio Value',
            value: formatCurrency(stats.portfolio_value.total, true),
            change: `${stats.portfolio_value.active_count} props`,
            trend: 'neutral',
            icon: DollarSign,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100',
            subtext: `Avg: ${formatCurrency(stats.portfolio_value.average_price, true)}`,
            details: {
                title: 'Portfolio Valuation',
                description: 'The total estimated market value of all your active property listings combined.',
                breakdown: [
                    { label: 'Total Portfolio Value', value: formatCurrency(stats.portfolio_value.total, true) },
                    { label: 'Active Properties', value: stats.portfolio_value.active_count },
                    { label: 'Average Price', value: formatCurrency(stats.portfolio_value.average_price, true) }
                ],
                insights: [
                    'Diversify your portfolio across different locations',
                    'Properties in prime locations appreciate 8-12% annually',
                    'Consider adding amenities to increase property value'
                ]
            }
        },
        {
            label: 'Avg Price / Acre',
            value: formatCurrency(stats.price_per_acre.seller_average, true),
            change: `+${stats.price_per_acre.premium_percentage}%`,
            trend: stats.price_per_acre.trend,
            icon: TrendingUp,
            color: 'text-amber-600',
            bgColor: 'bg-amber-100',
            subtext: `Market: ${formatCurrency(stats.price_per_acre.market_average, true)}`,
            details: {
                title: 'Price Per Acre Analysis',
                description: 'Compare your average land pricing against market rates. A premium percentage indicates your listings are priced above market average.',
                breakdown: [
                    { label: 'Your Average', value: formatCurrency(stats.price_per_acre.seller_average, true) },
                    { label: 'Market Average', value: formatCurrency(stats.price_per_acre.market_average, true) },
                    { label: 'Premium', value: `+${stats.price_per_acre.premium_percentage}%` }
                ],
                insights: [
                    'Market rates vary by location and infrastructure',
                    'Properties near developing areas command higher prices',
                    'Consider competitive pricing for faster sales'
                ]
            }
        }
    ]

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statItems.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                    >
                        <Card
                            className="border-none shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
                            onClick={() => setSelectedStat(item)}
                        >
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">{item.label}</p>
                                        <h3 className="text-2xl font-bold text-gray-900 mt-1">{item.value}</h3>
                                    </div>
                                    <div className="relative">
                                        <div className={`p-3 rounded-xl ${item.bgColor} ${item.color}`}>
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                    <div className={`flex items-center text-sm font-medium ${item.trend === 'up' ? 'text-green-600' :
                                        item.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                                        }`}>
                                        {item.trend === 'up' ? <ArrowUpRight className="h-4 w-4 mr-1" /> :
                                            item.trend === 'down' ? <ArrowDownRight className="h-4 w-4 mr-1" /> : null}
                                        {item.change}
                                    </div>
                                    <span className="text-xs text-gray-500">{item.subtext}</span>
                                </div>
                                <div className="mt-4 flex items-center text-xs text-gray-500 group-hover:text-primary transition-colors">
                                    <Info className="h-3 w-3 mr-1" />
                                    Click for insights
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Details Modal */}
            {selectedStat && (
                <Modal open={!!selectedStat} onClose={() => setSelectedStat(null)}>
                    <ModalHeader>
                        <div className="flex items-center gap-3">
                            <div className={`p-3 rounded-xl ${selectedStat.bgColor} ${selectedStat.color}`}>
                                <selectedStat.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <ModalTitle>{selectedStat.details.title}</ModalTitle>
                                <p className="text-sm text-gray-500 mt-1">Detailed insights and performance metrics</p>
                            </div>
                        </div>
                    </ModalHeader>
                    <ModalContent className="space-y-6 max-h-[70vh] overflow-y-auto">
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            <p className="text-gray-700">{selectedStat.details.description}</p>
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                                Key Metrics
                            </h4>
                            <div className="space-y-3">
                                {selectedStat.details.breakdown.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                        <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                        <span className="font-bold text-gray-900">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                                Actionable Insights
                            </h4>
                            <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                                <ul className="space-y-2">
                                    {selectedStat.details.insights.map((insight, idx) => (
                                        <li key={idx} className="flex items-start text-sm text-gray-700">
                                            <span className="text-amber-600 mr-2 mt-0.5">✦</span>
                                            <span>{insight}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </ModalContent>
                    <ModalFooter>
                        <Button
                            variant="outline"
                            onClick={() => setSelectedStat(null)}
                            className="mr-2"
                        >
                            Back to Dashboard
                        </Button>
                        <Button onClick={() => setSelectedStat(null)}>
                            Got it
                        </Button>
                    </ModalFooter>
                </Modal>
            )}
        </>
    )
}

export default SellerStatsCards
