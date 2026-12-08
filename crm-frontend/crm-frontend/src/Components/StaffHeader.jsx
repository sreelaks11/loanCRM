
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard, Users, Phone, Clock,
    FileText, Briefcase, TrendingUp, LogOut,
    Menu, X, UserCircle, ChevronDown
} from 'lucide-react'

const StaffHeader = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)

    const location = useLocation()
    const navigate = useNavigate()

    const user = JSON.parse(sessionStorage.getItem('user') || '{}')

    const navLinks = [
        { name: 'Dashboard', path: '/staff', icon: LayoutDashboard },
        { name: 'My Leads', path: '/staff/leads', icon: Users },
        { name: 'Call History', path: '/staff/calls', icon: Phone },
        { name: 'Follow-ups', path: '/staff/follow-ups', icon: Clock },
        { name: 'Documents', path: '/staff/documents', icon: FileText },
        { name: 'My Loans', path: '/staff/loans', icon: Briefcase },
        { name: 'Performance', path: '/staff/performance', icon: TrendingUp }
    ]

    const isActive = (path) => {
        if (path === '/staff') return location.pathname === '/staff'
        return location.pathname === path ||
            location.pathname.startsWith(path + '/')
    }

    const handleLogout = () => {
        sessionStorage.clear()
        navigate('/login')
    }

    return (
        <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-slate-100">

            {/* Top Navbar */}
            <div className="w-full px-4 sm:px-6">
                <div className="h-16 flex items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/staff"
                        className="flex items-center gap-2"
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                            <Phone size={21} />
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
                                Loan<span className="text-blue-600">CRM</span>
                            </h1>
                            <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">
                                Staff Portal
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map(item => {
                            const Icon = item.icon

                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                                        isActive(item.path)
                                            ? 'bg-blue-50 text-blue-700'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600'
                                    }`}
                                >
                                    <Icon size={17} />
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Profile */}
                    <div className="hidden lg:block relative">
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 p-2 rounded-xl hover:bg-slate-100 transition"
                        >
                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                                <UserCircle size={22} />
                            </div>

                            <div className="text-left">
                                <p className="text-sm font-semibold text-slate-800">
                                    {user.name || 'Staff'}
                                </p>
                                <p className="text-xs text-slate-500">
                                    Staff Member
                                </p>
                            </div>

                            <ChevronDown size={16} className="text-slate-400" />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 top-14 w-52 bg-white rounded-xl shadow-xl border border-slate-100 p-2">
                                <div className="px-3 py-2 border-b border-slate-100 mb-2">
                                    <p className="text-sm font-semibold text-slate-800">
                                        {user.name || 'Staff'}
                                    </p>
                                    <p className="text-xs text-slate-500 break-all">
                                        {user.email || ''}
                                    </p>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>

                </div>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="lg:hidden border-t border-slate-100 bg-white shadow-lg">
                    <div className="px-4 py-4">

                        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl mb-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                                <UserCircle size={24} />
                            </div>

                            <div>
                                <p className="font-semibold text-slate-800">
                                    {user.name || 'Staff'}
                                </p>
                                <p className="text-xs text-slate-500">
                                    Staff Member
                                </p>
                            </div>
                        </div>

                        <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {navLinks.map(item => {
                                const Icon = item.icon

                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setMenuOpen(false)}
                                        className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl text-center text-xs font-semibold transition ${
                                            isActive(item.path)
                                                ? 'bg-blue-600 text-white shadow-md'
                                                : 'bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                                        }`}
                                    >
                                        <Icon size={21} />
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </nav>

                        <button
                            onClick={handleLogout}
                            className="w-full mt-4 flex items-center justify-center gap-2 p-3 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            )}

        </header>
    )
}

export default StaffHeader
