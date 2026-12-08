
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    Menu, X, LayoutDashboard, Users, UserPlus,
    Share2, TrendingUp, CalendarDays, FileText,
    Building2, Wallet, BarChart3, LogOut
} from 'lucide-react'

const MobileAdminHeader = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    const links = [
        { name: 'Dashboard', path: '/mobile-admin', icon: LayoutDashboard },
        { name: 'All Leads', path: '/mobile-admin/leads', icon: Users },
        { name: 'Employees', path: '/mobile-admin/employees', icon: UserPlus },
        { name: 'Lead Distribution', path: '/mobile-admin/distribution', icon: Share2 },
        { name: 'Performance', path: '/mobile-admin/performance', icon: TrendingUp },
        { name: 'Follow-ups', path: '/mobile-admin/follow-ups', icon: CalendarDays },
        { name: 'Documents', path: '/mobile-admin/documents', icon: FileText },
        { name: 'Banks', path: '/mobile-admin/banks', icon: Building2 },
        { name: 'Loans', path: '/mobile-admin/loans', icon: Wallet },
        { name: 'Reports', path: '/mobile-admin/reports', icon: BarChart3 }
    ]

    const handleLogout = () => {
        sessionStorage.clear()
        navigate('/login')
    }

    return (
        <>
            <header className="w-full max-w-lg mx-auto bg-blue-700 text-white rounded-b-2xl shadow-md">
                <div className="flex items-center justify-between px-5 py-4">
                    <div>
                        <h1 className="text-xl font-extrabold">LoanCRM</h1>
                        <p className="text-xs text-blue-100">Mobile Admin Portal</p>
                    </div>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="p-2 rounded-lg hover:bg-blue-600 transition"
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {menuOpen && (
                    <nav className="px-4 pb-4 space-y-1">
                        {links.map(link => {
                            const Icon = link.icon

                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-600 transition text-sm font-medium"
                                >
                                    <Icon size={18} />
                                    {link.name}
                                </Link>
                            )
                        })}

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-600 transition text-sm font-medium"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </nav>
                )}
            </header>
        </>
    )
}

export default MobileAdminHeader
