import PropTypes from 'prop-types'
import { ChevronsUpDown, ChevronUp, ChevronDown } from 'lucide-react'
import { Button } from './Button'

// Support both old API (single header) and new API (columns array)
export default function TableHeader({ columns, label, sortKey, currentSort, sortConfig, onSort }) {
    // Old API: Single header with label and sortKey
    if (label && sortKey) {
        const handleSort = () => {
            if (!onSort) return
            onSort(sortKey)
        }

        const getSortIcon = () => {
            if (!currentSort || currentSort.key !== sortKey) {
                return <ChevronsUpDown className="h-4 w-4 text-gray-400" aria-hidden="true" />
            }
            return currentSort.direction === 'asc' ?
                <ChevronUp className="h-4 w-4 text-primary" aria-hidden="true" /> :
                <ChevronDown className="h-4 w-4 text-primary" aria-hidden="true" />
        }

        return (
            <th
                className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200 text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 shadow-sm"
                onClick={handleSort}
                aria-sort={
                    currentSort && currentSort.key === sortKey ?
                        (currentSort.direction === 'asc' ? 'ascending' : 'descending') :
                        'none'
                }
            >
                <div className="flex items-center justify-start">
                    {label}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="ml-1 h-5 w-5 p-0 focus:ring-2 focus:ring-primary/30 focus:ring-offset-1"
                        onClick={(e) => {
                            e.stopPropagation()
                            handleSort()
                        }}
                        aria-label={`Sort by ${label}`}
                    >
                        {getSortIcon()}
                    </Button>
                </div>
            </th>
        )
    }

    // New API: Multiple columns
    const handleSort = (key) => {
        if (!onSort) return

        let direction = 'asc'
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        onSort({ key, direction })
    }

    const getSortIcon = (columnKey) => {
        if (!sortConfig || sortConfig.key !== columnKey) {
            return <ChevronsUpDown className="h-4 w-4 text-gray-400" aria-hidden="true" />
        }
        return sortConfig.direction === 'asc' ?
            <ChevronUp className="h-4 w-4 text-primary" aria-hidden="true" /> :
            <ChevronDown className="h-4 w-4 text-primary" aria-hidden="true" />
    }

    return (
        <thead>
            <tr className="bg-gray-50">
                {columns.map((column) => (
                    <th
                        key={column.key}
                        className={`sticky top-0 z-10 bg-gray-50 border-b border-gray-200 text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider shadow-sm ${column.sortable ? 'cursor-pointer hover:bg-gray-100' : ''
                            }`}
                        onClick={() => column.sortable && handleSort(column.key)}
                        aria-sort={
                            sortConfig && sortConfig.key === column.key ?
                                (sortConfig.direction === 'asc' ? 'ascending' : 'descending') :
                                'none'
                        }
                    >
                        <div className={`flex items-center ${column.align === 'right' ? 'justify-end' : column.align === 'center' ? 'justify-center' : 'justify-start'}`}>
                            {column.label}
                            {column.sortable && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="ml-1 h-5 w-5 p-0 focus:ring-2 focus:ring-primary/30 focus:ring-offset-1"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleSort(column.key)
                                    }}
                                    aria-label={`Sort by ${column.label}`}
                                >
                                    {getSortIcon(column.key)}
                                </Button>
                            )}
                        </div>
                    </th>
                ))}
            </tr>
        </thead>
    )
}

TableHeader.propTypes = {
    // New API
    columns: PropTypes.arrayOf(PropTypes.shape({
        key: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        sortable: PropTypes.bool,
        align: PropTypes.oneOf(['left', 'center', 'right'])
    })),
    sortConfig: PropTypes.shape({
        key: PropTypes.string,
        direction: PropTypes.oneOf(['asc', 'desc'])
    }),
    // Old API
    label: PropTypes.string,
    sortKey: PropTypes.string,
    currentSort: PropTypes.shape({
        key: PropTypes.string,
        direction: PropTypes.oneOf(['asc', 'desc'])
    }),
    // Common
    onSort: PropTypes.func,
    ariaLabel: PropTypes.string
}