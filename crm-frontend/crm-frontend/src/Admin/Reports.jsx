
import { useEffect, useState } from 'react'
import {
    BarChart3, Phone, Target, TrendingUp,
    RefreshCw, Search, Users, CheckCircle
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import { getReportsAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const Reports = () => {
    const [reports, setReports] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [error, setError] = useState('')

    const fetchReports = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await getReportsAPI()
            setReports(Array.isArray(response.data) ? response.data : [])
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load reports')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchReports()
    }, [])

    const filteredReports = reports.filter(item => {
        const name = item.employee?.name || ''
        const email = item.employee?.email || ''

        return (
            name.toLowerCase().includes(search.toLowerCase()) ||
            email.toLowerCase().includes(search.toLowerCase())
        )
    })

    const totalCalls = reports.reduce((sum, item) => sum + item.totalCalls, 0)
    const todayCalls = reports.reduce((sum, item) => sum + item.todayCalls, 0)
    const totalTarget = reports.reduce(
        (sum, item) => sum + (item.employee?.dailyTarget || 0), 0
    )
    const remainingCalls = reports.reduce(
        (sum, item) => sum + item.remainingCalls, 0
    )

    const completion = totalTarget
        ? Math.min(Math.round((todayCalls / totalTarget) * 100), 100)
        : 0

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Business Analytics
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Performance Reports
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Monitor employee calling activity and daily targets.
                        </p>
                    </div>

                    <button
                        onClick={fetchReports}
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 transition"
                    >
                        <RefreshCw size={18} />
                        Refresh Reports
                    </button>
                </div>

                {/* SUMMARY CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                    {[
                        {
                            label: 'Total Staff',
                            value: reports.length,
                            icon: Users
                        },
                        {
                            label: 'All-time Calls',
                            value: totalCalls,
                            icon: Phone
                        },
                        {
                            label: "Today's Calls",
                            value: todayCalls,
                            icon: TrendingUp
                        },
                        {
                            label: 'Remaining Calls',
                            value: remainingCalls,
                            icon: Target
                        }
                    ].map((item, index) => {
                        const Icon = item.icon

                        return (
                            <div key={index} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-500">
                                            {item.label}
                                        </p>
                                        <h2 className="text-3xl font-extrabold text-slate-800 mt-2">
                                            {item.value}
                                        </h2>
                                    </div>
                                    <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                                        <Icon size={25} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* OVERALL PROGRESS */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                        <div>
                            <h2 className="text-lg font-extrabold text-slate-800">
                                Overall Daily Target Progress
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Today's calls compared with combined staff targets
                            </p>
                        </div>

                        <span className="text-2xl font-extrabold text-blue-700">
                            {completion}%
                        </span>
                    </div>

                    <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-700"
                            style={{ width: `${completion}%` }}
                        />
                    </div>

                    <div className="flex justify-between text-xs text-slate-500 mt-3">
                        <span>{todayCalls} calls completed</span>
                        <span>{totalTarget} total daily target</span>
                    </div>
                </div>

                {/* SEARCH */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6">
                    <div className="relative">
                        <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search employee name or email..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* EMPLOYEE REPORTS */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <h2 className="text-lg font-extrabold text-slate-800">
                            Employee Performance
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {filteredReports.length} employees found
                        </p>
                    </div>

                    {loading ? (
                        <div className="py-16 text-center text-blue-600">
                            <RefreshCw size={28} className="animate-spin mx-auto mb-3" />
                            Loading reports...
                        </div>
                    ) : error ? (
                        <div className="py-16 text-center text-red-600">
                            {error}
                        </div>
                    ) : filteredReports.length === 0 ? (
                        <div className="py-16 text-center text-slate-500">
                            <BarChart3 size={42} className="mx-auto mb-3 text-slate-300" />
                            No employee reports found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 p-5">
                            {filteredReports.map((item, index) => {
                                const employee = item.employee || {}
                                const target = employee.dailyTarget || 0
                                const progress = target
                                    ? Math.min(Math.round((item.todayCalls / target) * 100), 100)
                                    : 0

                                return (
                                    <div key={employee._id || index} className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h3 className="font-extrabold text-slate-800 text-lg">
                                                    {employee.name || 'Unknown Employee'}
                                                </h3>
                                                <p className="text-sm text-slate-500 mt-1">
                                                    {employee.email}
                                                </p>
                                            </div>

                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                employee.isActive
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : 'bg-red-50 text-red-700'
                                            }`}>
                                                {employee.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-3 gap-3 mt-6">
                                            <div className="bg-blue-50 rounded-xl p-3">
                                                <p className="text-xs text-blue-600 font-semibold">Total Calls</p>
                                                <p className="text-xl font-extrabold text-blue-800 mt-1">
                                                    {item.totalCalls}
                                                </p>
                                            </div>

                                            <div className="bg-indigo-50 rounded-xl p-3">
                                                <p className="text-xs text-indigo-600 font-semibold">Today</p>
                                                <p className="text-xl font-extrabold text-indigo-800 mt-1">
                                                    {item.todayCalls}
                                                </p>
                                            </div>

                                            <div className="bg-amber-50 rounded-xl p-3">
                                                <p className="text-xs text-amber-600 font-semibold">Remaining</p>
                                                <p className="text-xl font-extrabold text-amber-800 mt-1">
                                                    {item.remainingCalls}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-5">
                                            <div className="flex items-center justify-between text-sm mb-2">
                                                <span className="font-bold text-slate-600">
                                                    Daily Target: {target}
                                                </span>
                                                <span className="font-extrabold text-blue-700">
                                                    {progress}%
                                                </span>
                                            </div>

                                            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-700"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        {progress >= 100 && (
                                            <div className="mt-4 flex items-center gap-2 text-sm font-bold text-emerald-600">
                                                <CheckCircle size={17} />
                                                Daily target completed
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                <p className="text-xs text-slate-400 mt-5 text-center">
                    Report data is calculated from recorded employee calls.
                </p>
            </main>
             <Footer />
        </div>
    )
}

export default Reports
