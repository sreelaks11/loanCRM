
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    LayoutDashboard, Users, UserPlus, FileText,
    Landmark, Wallet, BarChart3, TrendingUp,
    Menu, X, LogOut, Bell, ChevronRight,
    PhoneCall, ClipboardList
} from 'lucide-react'

import { getDashboardStatsAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'

const MobileDashboard = () => {
    const [stats, setStats] = useState({})
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await getDashboardStatsAPI()
                setStats(res.data.stats || res.data)
            } catch (error) {
                console.log('Dashboard error:', error)
            }
        }

        fetchStats()
    }, [])

    const menuItems = [
        { name: 'Dashboard', path: '/mobile-admin', icon: LayoutDashboard },
        { name: 'All Leads', path: '/mobile-admin/leads', icon: Users },
        { name: 'Employees', path: '/mobile-admin/employees', icon: UserPlus },
        { name: 'Distribution', path: '/mobile-admin/distribution', icon: ClipboardList },
        { name: 'Performance', path: '/mobile-admin/performance', icon: TrendingUp },
        { name: 'Follow Ups', path: '/mobile-admin/follow-ups', icon: PhoneCall },
        { name: 'Documents', path: '/mobile-admin/documents', icon: FileText },
        { name: 'Banks', path: '/mobile-admin/banks', icon: Landmark },
        { name: 'Loans', path: '/mobile-admin/loans', icon: Wallet },
        { name: 'Reports', path: '/mobile-admin/reports', icon: BarChart3 }
    ]

    const cards = [
        {
            title: 'Total Leads',
            value: stats.totalLeads ?? 0,
            icon: Users,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            title: 'Total Staff',
            value: stats.totalStaff ?? 0,
            icon: UserPlus,
            color: 'bg-purple-100 text-purple-600'
        },
        {
            title: 'Today Calls',
            value: stats.todayCalls ?? 0,
            icon: PhoneCall,
            color: 'bg-green-100 text-green-600'
        },
        {
            title: 'Total Loans',
            value: stats.totalLoans ?? 0,
            icon: Wallet,
            color: 'bg-orange-100 text-orange-600'
        },
        {
            title: 'Approved Loans',
            value: stats.approvedLoans ?? 0,
            icon: TrendingUp,
            color: 'bg-emerald-100 text-emerald-600'
        },
        {
            title: 'Pending Leads',
            value: stats.pendingLeads ?? 0,
            icon: ClipboardList,
            color: 'bg-amber-100 text-amber-600'
        }
    ]

    const handleLogout = () => {
        sessionStorage.clear()
        window.location.href = '/login'
    }

    return (
        <div className="min-h-screen bg-slate-100">

            {/* HEADER */}
          <MobileAdminHeader />

            {/* SIDEBAR */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-[100] bg-black/50"
                    onClick={() => setMenuOpen(false)}
                >
                    <aside
                        className="absolute right-0 top-0 flex h-[100dvh] w-[280px] max-w-[85vw] flex-col overflow-hidden bg-white shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >

                        {/* SIDEBAR HEADER */}
                        <div className="flex items-center justify-between border-b border-slate-100 bg-blue-700 px-5 py-5 text-white">
                            <div>
                                <h2 className="text-lg font-bold">
                                    LoanCRM
                                </h2>
                                <p className="text-xs text-blue-100">
                                    Admin Menu
                                </p>
                            </div>

                            <button
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg bg-blue-600 p-2"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        {/* SIDEBAR LINKS */}
                        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                            {menuItems.map(item => {
                                const Icon = item.icon

                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        <Icon size={19} className="shrink-0" />

                                        <span className="flex-1">
                                            {item.name}
                                        </span>

                                        <ChevronRight size={16} />
                                    </Link>
                                )
                            })}
                        </nav>

                        {/* SIDEBAR LOGOUT */}
                        <div className="border-t border-slate-100 p-4">
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600 hover:bg-red-100"
                            >
                                <LogOut size={19} />
                                Logout
                            </button>
                        </div>

                    </aside>
                </div>
            )}

            {/* DASHBOARD CONTENT */}
            <main className="mx-auto max-w-lg space-y-5 px-4 py-5">

                {/* WELCOME SECTION */}
                <section className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-700 p-5 text-white shadow-lg">
                    <p className="text-sm text-blue-100">
                        Welcome back, Admin
                    </p>

                    <h2 className="mt-1 text-2xl font-bold">
                        Dashboard Overview
                    </h2>

                    <p className="mt-2 text-sm text-blue-100">
                        Manage your loan business from anywhere.
                    </p>

                    <Link
                        to="/mobile-admin/leads"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-blue-700"
                    >
                        View All Leads
                        <ChevronRight size={17} />
                    </Link>
                </section>

                {/* STATISTICS */}
                <section>
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="font-bold text-slate-800">
                            Business Overview
                        </h3>

                        <span className="text-xs text-slate-500">
                            Live statistics
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {cards.map((card, index) => {
                            const Icon = card.icon

                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                                >
                                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                                        <Icon size={20} />
                                    </div>

                                    <p className="text-xs font-medium text-slate-500">
                                        {card.title}
                                    </p>

                                    <p className="mt-1 text-2xl font-extrabold text-slate-800">
                                        {card.value}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* QUICK ACTIONS */}
                <section>
                    <h3 className="mb-3 font-bold text-slate-800">
                        Quick Actions
                    </h3>

                    <div className="grid grid-cols-2 gap-3">

                        <Link
                            to="/mobile-admin/leads"
                            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:bg-blue-50"
                        >
                            <Users className="shrink-0 text-blue-600" />
                            <span className="text-sm font-semibold text-slate-700">
                                Manage Leads
                            </span>
                        </Link>

                        <Link
                            to="/mobile-admin/employees"
                            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:bg-purple-50"
                        >
                            <UserPlus className="shrink-0 text-purple-600" />
                            <span className="text-sm font-semibold text-slate-700">
                                Employees
                            </span>
                        </Link>

                        <Link
                            to="/mobile-admin/loans"
                            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:bg-green-50"
                        >
                            <Wallet className="shrink-0 text-green-600" />
                            <span className="text-sm font-semibold text-slate-700">
                                Manage Loans
                            </span>
                        </Link>

                        <Link
                            to="/mobile-admin/reports"
                            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:bg-orange-50"
                        >
                            <BarChart3 className="shrink-0 text-orange-600" />
                            <span className="text-sm font-semibold text-slate-700">
                                View Reports
                            </span>
                        </Link>

                    </div>
                </section>

                {/* INFO CARD */}
                <section className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                            <TrendingUp size={22} />
                        </div>

                        <div>
                            <h3 className="font-bold text-slate-800">
                                LoanCRM Admin
                            </h3>

                            <p className="text-xs text-slate-500">
                                Your business at a glance
                            </p>
                        </div>
                    </div>
                </section>

                {/* LOGOUT */}
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white py-3 font-semibold text-red-600 hover:bg-red-50"
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </main>
        </div>
    )
}

export default MobileDashboard
