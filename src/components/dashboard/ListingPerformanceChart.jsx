import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Info } from 'lucide-react'

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <p className="font-bold text-gray-800 mb-2">{label}</p>
                <div className="space-y-1">
                    {payload.map((entry, index) => (
                        <div key={index} className="flex items-center">
                            <div
                                className="w-3 h-3 rounded-full mr-2"
                                style={{ backgroundColor: entry.color }}
                            ></div>
                            <span className="text-sm text-gray-600">{entry.name}: </span>
                            <span className="font-semibold ml-1">{entry.value}</span>
                        </div>
                    ))}
                    <div className="pt-2 mt-2 border-t border-gray-100">
                        <span className="text-xs text-gray-500">Conversion rate: </span>
                        <span className="text-xs font-semibold">
                            {payload[1] && payload[0] && payload[0].value > 0
                                ? ((payload[1].value / payload[0].value) * 100).toFixed(1) + '%'
                                : '0%'}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const ListingPerformanceChart = ({ data }) => {
    return (
        <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg font-semibold text-gray-800 flex items-center">
                            Listing Performance
                        </CardTitle>
                        <p className="text-sm text-gray-500">Views vs Inquiries by Property</p>
                    </div>
                    <div className="group relative">
                        <Info className="h-4 w-4 text-gray-400 cursor-help" />
                        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-64 bg-gray-800 text-white text-xs rounded-lg p-3 z-10">
                            <p>Compare how many views your properties receive versus actual inquiries. Higher conversion rates indicate more engaged buyers.</p>
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="h-[300px] w-full pl-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        layout="vertical"
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                        <XAxis type="number" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis
                            dataKey="name"
                            type="category"
                            width={100}
                            tick={{ fontSize: 11, fill: '#4B5563' }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(229, 231, 235, 0.4)' }} />
                        <Legend
                            wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                            formatter={(value) => <span className="text-gray-700">{value}</span>}
                        />
                        <Bar
                            dataKey="views"
                            name="Views"
                            fill="#8B5CF6"
                            radius={[0, 4, 4, 0]}
                            barSize={12}
                        />
                        <Bar
                            dataKey="inquiries"
                            name="Inquiries"
                            fill="#F59E0B"
                            radius={[0, 4, 4, 0]}
                            barSize={12}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}

export default ListingPerformanceChart
