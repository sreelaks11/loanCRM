
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
    LogOut, Menu, X, ChevronDown,
    LayoutDashboard, Users, UserPlus,
    Upload, Share2, Activity, CalendarDays,
    FileText, Building2, Wallet, BarChart3
} from 'lucide-react'

const AdminHeader = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    const handleLogout = () => {
        sessionStorage.clear()
        navigate('/login', { replace: true })
    }

    const links = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Leads', path: '/admin/leads', icon: Users },
        { name: 'Create Lead', path: '/admin/create-lead', icon: UserPlus },
        { name: 'Bulk Upload', path: '/admin/bulk-upload', icon: Upload },
        { name: 'Distribution', path: '/admin/distribution', icon: Share2 },
        { name: 'Employees', path: '/admin/employees', icon: Users },
        { name: 'Performance', path: '/admin/performance', icon: Activity },
        { name: 'Follow-ups', path: '/admin/follow-ups', icon: CalendarDays },
        { name: 'Documents', path: '/admin/documents', icon: FileText },
        { name: 'Banks', path: '/admin/banks', icon: Building2 },
        { name: 'Loans', path: '/admin/loans', icon: Wallet },
        { name: 'Reports', path: '/admin/reports', icon: BarChart3 }
    ]

    const isActive = (path) => {
        if (path === '/admin') {
            return location.pathname === '/admin'
        }

        return location.pathname === path ||
            location.pathname.startsWith(path + '/')
    }

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl shadow-md border-b border-blue-100">

            {/* TOP NAVBAR */}
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

                {/* LOGO */}
                <Link
                    to="/admin"
                    className="flex items-center gap-3 group"
                >
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-xl shadow-lg shadow-blue-200 group-hover:scale-110 transition duration-300">
                        <Activity className="text-white" size={25} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                            LoanCRM
                        </h1>
                        <p className="text-[10px] uppercase tracking-[3px] text-slate-400 font-semibold">
                            Management Portal
                        </p>
                    </div>
                </Link>

                {/* DESKTOP RIGHT */}
                <div className="hidden lg:flex items-center gap-4">

                    <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-semibold text-blue-800">
                            Admin Portal
                        </span>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-100 px-4 py-2.5 rounded-xl font-semibold hover:bg-red-600 hover:text-white hover:shadow-lg hover:shadow-red-200 transition-all duration-300"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="lg:hidden p-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition"
                    aria-label="Toggle navigation"
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden lg:block border-t border-slate-100 bg-gradient-to-r from-slate-50 via-white to-blue-50">

                <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-center gap-2">

                    {links.map((link) => {
                        const Icon = link.icon
                        const active = isActive(link.path)

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                                    active
                                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200'
                                        : 'text-slate-600 hover:text-blue-700 hover:bg-blue-100'
                                }`}
                            >
                                <Icon size={16} />
                                {link.name}
                            </Link>
                        )
                    })}

                </div>
            </nav>

            {/* MOBILE NAVIGATION */}
            <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
                menuOpen ? 'max-h-[85vh] border-t border-blue-100' : 'max-h-0'
            }`}>

                <nav className="bg-gradient-to-br from-slate-50 to-blue-50 p-4 overflow-y-auto max-h-[75vh]">

                    <div className="flex items-center gap-2 mb-4 px-2">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                        <span className="text-sm font-bold text-blue-800">
                            Admin Navigation
                        </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">

                        {links.map((link) => {
                            const Icon = link.icon
                            const active = isActive(link.path)

                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={`flex flex-col sm:flex-row items-center sm:justify-start gap-2 p-3 rounded-xl text-center sm:text-left text-xs sm:text-sm font-semibold transition-all duration-300 ${
                                        active
                                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200'
                                            : 'bg-white text-slate-600 border border-slate-100 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                                    }`}
                                >
                                    <Icon size={19} />
                                    <span>{link.name}</span>
                                </Link>
                            )
                        })}

                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full mt-4 flex items-center justify-center gap-2 bg-red-50 text-red-600 border border-red-100 p-3 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all duration-300"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </nav>
            </div>

        </header>
    )
}

export default AdminHeader
