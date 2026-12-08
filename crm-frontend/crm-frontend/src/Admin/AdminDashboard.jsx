
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Users, Phone, FileText, CheckCircle,
    TrendingUp, UserPlus, ClipboardList,
    ArrowUpRight, Activity, Upload,
    Smartphone, BarChart3
} from 'lucide-react'

import { getDashboardStatsAPI } from '../Service/apiServices'
import AdminHeader from '../Components/AdminHeader'
import Footer from '../Components/Footer'

const AdminDashboard = () => {

    const [stats, setStats] = useState({
        totalLeads: 0,
        totalStaff: 0,
        activeStaff: 0,
        todayCalls: 0,
        totalLoans: 0,
        approvedLoans: 0,
        pendingLeads: 0
    })

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await getDashboardStatsAPI()
                setStats(response.data)
            } catch (error) {
                console.log('Dashboard error:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchStats()
    }, [])

    const cards = [
        {
            title: 'Total Leads',
            value: stats.totalLeads,
            icon: Users,
            color: 'from-blue-500 to-blue-700',
            bg: 'bg-blue-50',
            text: 'text-blue-600'
        },
        {
            title: 'Total Employees',
            value: stats.totalStaff,
            icon: UserPlus,
            color: 'from-indigo-500 to-indigo-700',
            bg: 'bg-indigo-50',
            text: 'text-indigo-600'
        },
        {
            title: 'Active Employees',
            value: stats.activeStaff,
            icon: CheckCircle,
            color: 'from-emerald-500 to-green-700',
            bg: 'bg-emerald-50',
            text: 'text-emerald-600'
        },
        {
            title: 'Today Calls',
            value: stats.todayCalls,
            icon: Phone,
            color: 'from-violet-500 to-purple-700',
            bg: 'bg-violet-50',
            text: 'text-violet-600'
        },
        {
            title: 'Total Loans',
            value: stats.totalLoans,
            icon: FileText,
            color: 'from-cyan-500 to-blue-700',
            bg: 'bg-cyan-50',
            text: 'text-cyan-600'
        },
        {
            title: 'Approved Loans',
            value: stats.approvedLoans,
            icon: TrendingUp,
            color: 'from-green-500 to-emerald-700',
            bg: 'bg-green-50',
            text: 'text-green-600'
        },
        {
            title: 'Pending Leads',
            value: stats.pendingLeads,
            icon: ClipboardList,
            color: 'from-orange-500 to-amber-600',
            bg: 'bg-orange-50',
            text: 'text-orange-600'
        }
    ]

    const actions = [
        {
            title: 'Create New Lead',
            description: 'Add a new customer lead',
            icon: UserPlus,
            link: '/admin/create-lead',
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            title: 'View All Leads',
            description: 'Manage customer leads',
            icon: Users,
            link: '/admin/leads',
            color: 'text-indigo-600',
            bg: 'bg-indigo-50'
        },
        {
            title: 'Manage Employees',
            description: 'View and manage staff',
            icon: UserPlus,
            link: '/admin/employees',
            color: 'text-violet-600',
            bg: 'bg-violet-50'
        },
        {
            title: 'Distribute Leads',
            description: 'Assign leads to employees',
            icon: Activity,
            link: '/admin/distribution',
            color: 'text-cyan-600',
            bg: 'bg-cyan-50'
        },
        {
            title: 'Bulk Upload',
            description: 'Upload multiple leads',
            icon: Upload,
            link: '/admin/bulk-upload',
            color: 'text-emerald-600',
            bg: 'bg-emerald-50'
        },
        {
            title: 'View Reports',
            description: 'Check business performance',
            icon: BarChart3,
            link: '/admin/reports',
            color: 'text-orange-600',
            bg: 'bg-orange-50'
        },
        {
            title: 'Mobile Admin',
            description: 'Open mobile admin portal',
            icon: Smartphone,
            link: '/mobile-admin',
            color: 'text-purple-600',
            bg: 'bg-purple-50'
        }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

            <AdminHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* WELCOME SECTION */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-7 md:p-10 mb-9 shadow-xl shadow-blue-200">

                    <div className="absolute -right-10 -top-16 w-64 h-64 bg-white/10 rounded-full" />
                    <div className="absolute right-40 -bottom-28 w-56 h-56 bg-white/10 rounded-full" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                        <div>
                            <p className="text-blue-100 font-medium text-sm tracking-widest uppercase">
                                LoanCRM Administration
                            </p>

                            <h1 className="text-3xl md:text-4xl font-bold text-white mt-3">
                                Admin Dashboard
                            </h1>

                            <p className="text-blue-100 mt-3 max-w-xl">
                                Welcome back! Monitor your leads, manage your team
                                and track your business performance.
                            </p>
                        </div>

                        <div className="hidden sm:flex bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/20">
                            <Activity size={45} className="text-white" />
                        </div>

                    </div>
                </div>

                {/* STATISTICS */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-slate-800">
                            Business Overview
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Your platform statistics at a glance
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                        <div className="animate-spin w-9 h-9 border-4 border-blue-600 border-t-transparent rounded-full mx-auto" />
                        <p className="text-slate-500 mt-4">
                            Loading dashboard...
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                        {cards.map((card, index) => {
                            const Icon = card.icon

                            return (
                                <div
                                    key={index}
                                    className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="flex justify-between items-start">

                                        <div>
                                            <p className="text-slate-500 text-sm font-medium">
                                                {card.title}
                                            </p>

                                            <h2 className="text-3xl font-bold text-slate-800 mt-3">
                                                {card.value ?? 0}
                                            </h2>

                                            <p className="text-xs text-slate-400 mt-2">
                                                Current overview
                                            </p>
                                        </div>

                                        <div className={`bg-gradient-to-br ${card.color} p-3.5 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon className="text-white" size={24} />
                                        </div>

                                    </div>

                                    <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${card.color} mt-5 group-hover:w-full transition-all duration-500`} />

                                </div>
                            )
                        })}

                    </div>
                )}

                {/* QUICK ACTIONS */}
                <div className="mt-10">

                    <div className="mb-5">
                        <h2 className="text-xl md:text-2xl font-bold text-slate-800">
                            Quick Actions
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Access important management sections quickly
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                        {actions.map((action, index) => {
                            const Icon = action.icon

                            return (
                                <Link
                                    to={action.link}
                                    key={index}
                                    className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="flex items-start justify-between">

                                        <div className={`${action.bg} ${action.color} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon size={23} />
                                        </div>

                                        <ArrowUpRight
                                            size={20}
                                            className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                                        />

                                    </div>

                                    <h3 className="font-bold text-slate-800 mt-5 group-hover:text-blue-700 transition">
                                        {action.title}
                                    </h3>

                                    <p className="text-sm text-slate-500 mt-1">
                                        {action.description}
                                    </p>
                                </Link>
                            )
                        })}

                    </div>
                </div>

            </main>
            <Footer />
        </div>
    )
}

export default AdminDashboard
