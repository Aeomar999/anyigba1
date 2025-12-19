import { Clock, X } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

export default function RecentSearches({ searches, onApply, onDelete }) {
    if (!searches || searches.length === 0) return null;

    return (
        <Card className="h-full">
            <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-500" />
                    Recent Searches
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {searches.map(search => (
                        <div key={search.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => onApply(search)}>
                            <div className="flex-1">
                                <div className="font-medium text-sm text-gray-900">{search.query}</div>
                                <div className="flex gap-2 mt-1">
                                    {search.filters.map((filter, i) => (
                                        <Badge key={i} variant="secondary" className="text-[10px] bg-white border-gray-200 text-gray-600 font-normal">
                                            {filter}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500 hover:bg-red-50 h-8 w-8 p-0"
                                onClick={(e) => { e.stopPropagation(); onDelete(search.id); }}
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
