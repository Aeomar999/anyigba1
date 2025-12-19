import { useState } from 'react'
import { Search, Bell, Mail, LayoutGrid, Map as MapIcon, FileText, Home, Settings, LogOut, Filter, ArrowUpDown, Plus, Download, Eye, MoreHorizontal, Building, ChevronDown } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const PROPERTY_DATA = [
    {
        id: 1,
        property: "Plot 14, Block B, Ayigya",
        category: "Residential Land",
        location: "Ayigya, Kumasi",
        size: "70x100 sqft",
        price: "GHC 150,000",
        date: "10/12/2025",
        status: "Active",
        type: "land"
    },
    {
        id: 2,
        property: "3 Bedroom House",
        category: "Residential Building",
        location: "East Legon, Accra",
        size: "3 bedrooms, 2 washrooms",
        price: "GHC 850,000",
        date: "09/12/2025",
        status: "Pending",
        type: "building"
    },
    {
        id: 3,
        property: "Commercial Land",
        category: "Commercial Land",
        location: "Spintex, Accra",
        size: "100x100 sqft",
        price: "GHC 500,000",
        date: "09/12/2025",
        status: "Active",
        type: "land"
    },
    {
        id: 4,
        property: "Uncompleted Building",
        category: "Uncompleted Building",
        location: "Kasoa",
        size: "5 bedrooms (Lintel level)",
        price: "GHC 1,500,000",
        date: "08/12/2025",
        status: "Sold",
        type: "building"
    },
    {
        id: 5,
        property: "Luxury Apartment in Kumasi",
        category: "Buildings",
        location: "Kumasi",
        size: "2 bedrooms, 1 washroom",
        price: "GHC 1,000,000",
        date: "08/12/2025",
        status: "Sold",
        type: "building"
    }
]

export default function TestPage() {
    const { setDefaultUser } = useAuth()
    const navigate = useNavigate()
    const [isExpanded, setIsExpanded] = useState(false)

    const handleSetDefaultSeller = () => {
        setDefaultUser('seller')
        navigate('/seller')
    }

    const handleSetDefaultAdmin = () => {
        setDefaultUser('admin')
        navigate('/admin')
    }

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-50/40 via-gray-50 to-gray-50 flex font-sans text-slate-800">
            {/* Test Controls */}
            <div className="fixed top-4 right-4 z-50 bg-white p-4 rounded-lg shadow-lg">
                <h3 className="font-bold mb-2">Test Controls</h3>
                <div className="space-y-2">
                    <Button onClick={handleSetDefaultSeller} className="w-full">
                        Set Seller & Go to Dashboard
                    </Button>
                    <Button onClick={handleSetDefaultAdmin} variant="outline" className="w-full">
                        Set Admin & Go to Dashboard
                    </Button>
                </div>
            </div>

            {/* Sidebar */}
            <aside
                className={`
                    fixed left-0 top-0 h-full bg-white/80 backdrop-blur-xl flex flex-col py-6 border-r border-slate-200/60 z-50 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${isExpanded ? 'w-72 items-start px-5' : 'w-24 items-center'}
                `}
            >
                {/* Logo Area */}
                <div className={`flex items-center gap-4 mb-10 ${isExpanded ? 'px-1' : 'justify-center w-full'}`}>
                    <div className="w-11 h-11 min-w-[2.75rem] bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-green-700 font-bold text-xl relative overflow-hidden shadow-sm ring-1 ring-green-900/5">
                        <div className="absolute inset-0 bg-white/40 mix-blend-overlay"></div>
                        <img src="/logo.png" alt="" className="w-6 h-6 object-contain relative z-10" onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentNode.innerText = 'A'
                        }} />
                    </div>

                    <div className={`transition-all duration-300 delay-75 ${isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 hidden'}`}>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 tracking-tight">ANYIGBA</span>
                    </div>
                </div>

                {/* Toggle Button */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className={`
                        absolute -right-3.5 top-24 bg-white border border-slate-200 text-slate-400 rounded-full p-1.5 shadow-md shadow-slate-200/50 hover:bg-slate-50 hover:text-green-600 transition-all duration-300 z-50 focus:outline-none focus:ring-2 focus:ring-green-500/20 active:scale-95
                        ${isExpanded ? 'rotate-90' : '-rotate-90'}
                    `}
                >
                    <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <nav className="flex flex-col gap-2.5 w-full">
                    <NavIcon icon={LayoutGrid} label="Dashboard" isExpanded={isExpanded} />
                    <NavIcon icon={MapIcon} label="Listings" active isExpanded={isExpanded} />
                    <NavIcon icon={FileText} label="Documents" isExpanded={isExpanded} />
                    <NavIcon icon={Home} label="Properties" isExpanded={isExpanded} />
                </nav>

                <div className="mt-auto flex flex-col gap-2.5 w-full">
                    <NavIcon icon={Settings} label="Settings" isExpanded={isExpanded} />
                    <NavIcon icon={LogOut} label="Logout" className="text-red-500 hover:bg-red-50 hover:text-red-600" isExpanded={isExpanded} />
                </div>
            </aside>

            {/* Main Content */}
            <main
                className={`
                    flex-1 flex flex-col min-h-screen transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                    ${isExpanded ? 'pl-72' : 'pl-24'}
                `}
            >
                {/* Header */}
                <header className="h-24 px-10 flex items-center justify-between bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-40 transition-all duration-300">
                    <div className="w-96">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-green-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="w-full pl-11 pr-4 py-2.5 bg-slate-100/50 hover:bg-slate-100/80 focus:bg-white rounded-2xl text-sm transition-all duration-200 border-none focus:ring-4 focus:ring-green-500/10 shadow-sm focus:shadow-md"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                <span className="text-[10px] font-medium text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">⌘ K</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-5">
                        <button className="p-2.5 bg-white rounded-xl hover:bg-slate-50 hover:shadow-md border border-transparent hover:border-slate-100 transition-all duration-200 relative group">
                            <Bell className="w-5 h-5 text-slate-600 group-hover:text-green-700 transition-colors" />
                            <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                        </button>
                        <button className="p-2.5 bg-white rounded-xl hover:bg-slate-50 hover:shadow-md border border-transparent hover:border-slate-100 transition-all duration-200 relative group">
                            <Mail className="w-5 h-5 text-slate-600 group-hover:text-green-700 transition-colors" />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                        </button>

                        <div className="flex items-center gap-3.5 pl-5 border-l border-slate-200/60">
                            <div className="relative">
                                <img
                                    src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                                    alt="User"
                                    className="w-11 h-11 rounded-xl object-cover ring-2 ring-white shadow-md cursor-pointer hover:ring-green-100 transition-all"
                                />
                                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-bold text-slate-900 leading-none mb-0.5">John Snow</p>
                                <p className="text-xs font-medium text-slate-500">Property Seller</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="p-10 max-w-[1700px] mx-auto w-full">
                    <div className="flex items-end justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Your Property Listings</h1>
                            <p className="text-slate-500 mt-1">Manage and track your property portfolio efficiently.</p>
                        </div>
                        <Button className="bg-green-700 hover:bg-green-800 text-white rounded-xl h-10 px-5 gap-2 text-sm font-semibold shadow-lg shadow-green-900/20 hover:shadow-xl hover:shadow-green-900/30 transition-all">
                            <Plus className="w-4 h-4" /> Add New Listing
                        </Button>
                    </div>

                    <div className="bg-white/70 backdrop-blur-md rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white/50 overflow-hidden ring-1 ring-black/5">
                        {/* Toolbar */}
                        <div className="p-6 flex flex-col lg:flex-row items-center justify-between gap-4 border-b border-slate-100">
                            <div className="flex items-center gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
                                <Badge variant="outline" className="h-10 px-4 rounded-full border-slate-200 text-slate-600 bg-white/50 shadow-sm font-medium hover:bg-white transition-colors cursor-default">
                                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                                    4 Selected
                                </Badge>
                                <div className="h-6 w-px bg-slate-200 mx-1"></div>
                                <Button variant="outline" size="sm" className="h-10 rounded-full px-5 border-slate-200 text-slate-600 hover:text-green-700 hover:border-green-200 hover:bg-green-50/50 gap-2 font-medium transition-all shadow-sm">
                                    <Filter className="w-3.5 h-3.5" /> Filter
                                </Button>
                                <Button variant="outline" size="sm" className="h-10 rounded-full px-5 border-slate-200 text-slate-600 hover:text-green-700 hover:border-green-200 hover:bg-green-50/50 gap-2 font-medium transition-all shadow-sm">
                                    <ArrowUpDown className="w-3.5 h-3.5" /> Sort
                                </Button>
                                <div className="relative w-64 lg:w-80 ml-2">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search within results..."
                                        className="w-full h-10 pl-10 pr-4 rounded-full border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500/30 transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
                                <Button variant="ghost" size="sm" className="h-9 w-9 rounded-full text-slate-500 hover:text-green-700 hover:bg-green-50">
                                    <Download className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-9 w-9 rounded-full text-slate-500 hover:text-green-700 hover:bg-green-50">
                                    <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-9 w-9 rounded-full text-slate-500 hover:text-green-700 hover:bg-green-50">
                                    <MoreHorizontal className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-slate-50/80 backdrop-blur-sm">
                                    <TableRow className="hover:bg-transparent border-slate-100">
                                        <TableHead className="w-16 pl-8">
                                            <Checkbox className="rounded data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 border-slate-300" />
                                        </TableHead>
                                        <TableHead className="min-w-[240px] text-slate-500 font-semibold tracking-wide text-xs uppercase py-5">Property</TableHead>
                                        <TableHead className="text-slate-500 font-semibold tracking-wide text-xs uppercase">Category</TableHead>
                                        <TableHead className="text-slate-500 font-semibold tracking-wide text-xs uppercase">Location</TableHead>
                                        <TableHead className="text-slate-500 font-semibold tracking-wide text-xs uppercase">Size</TableHead>
                                        <TableHead className="text-slate-500 font-semibold tracking-wide text-xs uppercase">Price</TableHead>
                                        <TableHead className="text-slate-500 font-semibold tracking-wide text-xs uppercase">Date</TableHead>
                                        <TableHead className="text-slate-500 font-semibold tracking-wide text-xs uppercase">Status</TableHead>
                                        <TableHead className="w-16"></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {PROPERTY_DATA.map((item) => (
                                        <TableRow key={item.id} className="hover:bg-green-50/40 border-slate-100 transition-colors duration-150 group">
                                            <TableCell className="pl-8">
                                                <Checkbox className="rounded data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 border-slate-300" />
                                            </TableCell>
                                            <TableCell>
                                                <div className="font-semibold text-slate-800 text-[15px]">{item.property}</div>
                                                <div className="text-xs text-slate-400 mt-0.5">ID: #PROP-{item.id}002</div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant="secondary"
                                                    className={`
                                                        rounded-lg px-2.5 py-1 font-medium text-xs gap-1.5 border
                                                        ${item.type === 'land'
                                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100 group-hover:bg-emerald-100/80 transition-colors'
                                                            : 'bg-blue-50 text-blue-700 border-blue-100 group-hover:bg-blue-100/80 transition-colors'
                                                        }
                                                    `}
                                                >
                                                    {item.type === 'land' ? <MapIcon className="w-3 h-3 opacity-70" /> : <Building className="w-3 h-3 opacity-70" />}
                                                    {item.category}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-slate-600 text-sm font-medium">{item.location}</TableCell>
                                            <TableCell className="text-slate-500 text-sm">
                                                {item.size.split(',').map((s, i) => (
                                                    <div key={i} className="truncate max-w-[120px]">{s.trim()}{i < item.size.split(',').length - 1 && ','}</div>
                                                ))}
                                            </TableCell>
                                            <TableCell>
                                                <div className="font-bold text-slate-800 tabular-nums">{item.price}</div>
                                            </TableCell>
                                            <TableCell className="text-slate-500 text-sm">{item.date}</TableCell>
                                            <TableCell>
                                                <StatusBadge status={item.status} compact={isExpanded} />
                                            </TableCell>
                                            <TableCell>
                                                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition-colors opacity-0 group-hover:opacity-100">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        {/* Pagination */}
                        <div className="p-4 border-t border-slate-100/80 flex items-center justify-between bg-slate-50/30">
                            <span className="text-sm text-slate-500 font-medium pl-4">Showing <span className="text-slate-900 font-bold">1-5</span> of <span className="text-slate-900 font-bold">5</span> listings</span>
                            <div className="flex items-center gap-2 pr-2">
                                <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-white hover:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm bg-white" disabled>Previous</button>
                                <button className="px-4 py-2 bg-slate-900 text-white border border-transparent rounded-lg text-sm font-medium hover:bg-slate-800 shadow-md shadow-slate-900/10 transition-all">Next</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

function NavIcon({ icon: Icon, active, className, label, isExpanded }) {
    return (
        <button
            title={!isExpanded ? label : undefined}
            className={`
                flex items-center transition-all duration-300 group relative
                ${isExpanded
                    ? 'w-full px-5 py-3.5 rounded-2xl mx-0'
                    : 'w-12 h-12 justify-center rounded-2xl mx-auto'
                }
                ${active && isExpanded ? 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 shadow-sm ring-1 ring-green-100' : ''}
                ${active && !isExpanded ? 'bg-gradient-to-br from-green-700 to-green-800 text-white shadow-lg shadow-green-900/30 ring-4 ring-green-50' : ''}
                ${!active ? 'text-slate-500 hover:text-green-700 hover:bg-slate-50' : ''}
                ${className}
            `}
        >
            <Icon className={`
                transition-all duration-300 ease-out
                ${isExpanded ? 'w-5 h-5 flex-shrink-0' : 'w-6 h-6'} 
                ${active && !isExpanded ? 'text-white scale-110' : 'group-hover:scale-110'} 
                ${active && isExpanded ? 'text-green-600 drop-shadow-sm' : ''}
            `} />

            <span className={`
                ml-3 font-semibold whitespace-nowrap transition-all duration-300 origin-left
                ${isExpanded ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-4 scale-95 hidden absolute'}
            `}>
                {label}
            </span>

            {/* Active Indicator Line for Expanded State */}
            {active && isExpanded && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-green-600 rounded-r-full shadow-lg shadow-green-500/30"></div>
            )}
        </button>
    )
}

function StatusBadge({ status, compact }) {
    if (status === 'Active') {
        if (compact) {
            return (
                <div title="Active" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-50 text-orange-500 ring-1 ring-orange-100 shadow-sm hover:scale-110 transition-transform cursor-help">
                    <span className="text-base filter drop-shadow-sm">🔥</span>
                </div>
            )
        }
        return (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 text-orange-600 ring-1 ring-orange-100/80 shadow-sm">
                <span className="mr-1.5 text-base">🔥</span> Active
            </span>
        )
    }

    if (status === 'Pending') {
        if (compact) {
            return (
                <div title="Pending" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-50 text-amber-600 ring-1 ring-amber-100 shadow-sm hover:scale-110 transition-transform cursor-help">
                    <div className="w-4 h-4 border-[2.5px] border-amber-500 border-t-transparent rounded-full animate-spin" />
                </div>
            )
        }
        return (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-amber-100/80 shadow-sm">
                <span className="w-2 h-2 border-2 border-amber-500 rounded-full mr-2"></span> Pending
            </span>
        )
    }

    if (status === 'Sold') {
        if (compact) {
            return (
                <div title="Sold" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white ring-1 ring-slate-800 shadow-md shadow-slate-900/20 hover:scale-110 transition-transform cursor-help">
                    <span className="text-base">🏠</span>
                </div>
            )
        }
        return (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white ring-1 ring-slate-700 shadow-md shadow-slate-900/10">
                <span className="mr-1.5 opacity-80">🏠</span> Sold
            </span>
        )
    }

    return null
}
