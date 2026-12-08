
import { useEffect, useState } from 'react'
import {
    Target, PhoneCall, Users, TrendingUp,
    Search, RefreshCw, CheckCircle, Clock,
    Phone, PhoneOff, Star, CalendarDays
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import { getAllStaffPerformanceAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const Performance = () => {
    const [performance, setPerformance] = useState([])
    const [summary, setSummary] = useState({
        totalStaff: 0,
        totalCalls: 0
    })
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchPerformance = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await getAllStaffPerformanceAPI()
console.log('Performance API:', response.data)
            const data = response.data

            setPerformance(data.performance || [])
            setSummary({
                totalStaff: data.totalStaff || 0,
                totalCalls: data.totalCalls || 0
            })
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load staff performance'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPerformance()
    }, [])

    const filteredPerformance = performance.filter(employee =>
        employee.name?.toLowerCase().includes(search.toLowerCase()) ||
        employee.email?.toLowerCase().includes(search.toLowerCase())
    )

    const totalTarget = performance.reduce(
        (sum, employee) => sum + (employee.dailyTarget || 0), 0
    )

    const totalInterested = performance.reduce(
        (sum, employee) => sum + (employee.interestedCalls || 0), 0
    )

    const averageCompletion = totalTarget
        ? Math.round((summary.totalCalls / totalTarget) * 100)
        : 0

    const getProgressColor = (percentage) => {
        if (percentage >= 100) return 'bg-green-500'
        if (percentage >= 60) return 'bg-blue-600'
        if (percentage >= 30) return 'bg-amber-500'
        return 'bg-red-500'
    }

    const today = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    })

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm text-blue-600 font-bold uppercase tracking-widest">
                            Team Analytics
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Staff Performance
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Monitor daily calls and employee productivity.
                        </p>
                    </div>

                    <button
                        onClick={fetchPerformance}
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 hover:shadow-md transition"
                    >
                        <RefreshCw size={18} />
                        Refresh Data
                    </button>
                </div>

                {/* DATE */}
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                    <CalendarDays size={17} className="text-blue-600" />
                    Today's Performance - {today}
                </div>

                {/* ERROR */}
                {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
                        {error}
                    </div>
                )}

                {/* SUMMARY CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Total Staff</p>
                                <h2 className="text-3xl font-extrabold text-slate-800 mt-2">
                                    {summary.totalStaff}
                                </h2>
                            </div>
                            <div className="p-4 bg-blue-100 text-blue-700 rounded-2xl">
                                <Users size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Calls Today</p>
                                <h2 className="text-3xl font-extrabold text-blue-700 mt-2">
                                    {summary.totalCalls}
                                </h2>
                            </div>
                            <div className="p-4 bg-indigo-100 text-indigo-700 rounded-2xl">
                                <PhoneCall size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Total Daily Target</p>
                                <h2 className="text-3xl font-extrabold text-slate-800 mt-2">
                                    {totalTarget}
                                </h2>
                            </div>
                            <div className="p-4 bg-purple-100 text-purple-700 rounded-2xl">
                                <Target size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Interested Calls</p>
                                <h2 className="text-3xl font-extrabold text-green-600 mt-2">
                                    {totalInterested}
                                </h2>
                            </div>
                            <div className="p-4 bg-green-100 text-green-700 rounded-2xl">
                                <Star size={25} />
                            </div>
                        </div>
                    </div>

                </div>

                {/* OVERALL PROGRESS */}
                <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                        <div>
                            <p className="text-blue-100 text-sm font-semibold">
                                Overall Team Target Achievement
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                                {averageCompletion}%
                            </h2>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/15">
                            <TrendingUp size={32} />
                        </div>
                    </div>

                    <div className="w-full h-3 rounded-full bg-white/20 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-white transition-all duration-700"
                            style={{ width: `${Math.min(averageCompletion, 100)}%` }}
                        />
                    </div>

                    <div className="flex justify-between text-sm text-blue-100 mt-3">
                        <span>{summary.totalCalls} calls completed</span>
                        <span>{totalTarget} calls target</span>
                    </div>
                </div>

                {/* EMPLOYEE PERFORMANCE */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="p-5 sm:p-6 border-b border-slate-100">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-extrabold text-slate-800">
                                    Employee Performance
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    Individual daily call progress
                                </p>
                            </div>

                            <div className="relative w-full sm:w-72">
                                <Search
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search employee..."
                                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-16 text-center text-blue-600">
                            <RefreshCw size={28} className="animate-spin mx-auto mb-3" />
                            Loading performance...
                        </div>
                    ) : filteredPerformance.length === 0 ? (
                        <div className="py-16 text-center text-slate-500">
                            <Users size={40} className="mx-auto mb-3 text-slate-300" />
                            No employee performance found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 p-5 sm:p-6">
                            {filteredPerformance.map(employee => (
                                <div
                                    key={employee.employeeId}
                                    className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition"
                                >
                                    {/* EMPLOYEE INFO */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-lg">
                                                {employee.name?.charAt(0)?.toUpperCase()}
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="font-extrabold text-slate-800 truncate">
                                                    {employee.name}
                                                </h3>
                                                <p className="text-xs text-slate-500 truncate mt-1">
                                                    {employee.email}
                                                </p>
                                            </div>
                                        </div>

                                        <span className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                                            employee.isActive
                                                ? 'bg-green-50 text-green-700'
                                                : 'bg-red-50 text-red-700'
                                        }`}>
                                            {employee.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>

                                    {/* PROGRESS */}
                                    <div className="mt-6">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm font-bold text-slate-600">
                                                Daily Target Progress
                                            </span>
                                            <span className="text-sm font-extrabold text-blue-700">
                                                {employee.percentage}%
                                            </span>
                                        </div>

                                        <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-700 ${getProgressColor(employee.percentage)}`}
                                                style={{
                                                    width: `${Math.min(employee.percentage, 100)}%`
                                                }}
                                            />
                                        </div>

                                        <div className="flex justify-between text-xs text-slate-500 mt-2">
                                            <span>
                                                {employee.completedCalls} completed
                                            </span>
                                            <span>
                                                Target: {employee.dailyTarget}
                                            </span>
                                        </div>
                                    </div>

                                    {/* CALL STATS */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                                        <div className="bg-blue-50 rounded-xl p-3">
                                            <Phone size={17} className="text-blue-600 mb-2" />
                                            <p className="text-xl font-extrabold text-blue-800">
                                                {employee.completedCalls}
                                            </p>
                                            <p className="text-xs text-slate-500">Total Calls</p>
                                        </div>

                                        <div className="bg-green-50 rounded-xl p-3">
                                            <CheckCircle size={17} className="text-green-600 mb-2" />
                                            <p className="text-xl font-extrabold text-green-800">
                                                {employee.connectedCalls}
                                            </p>
                                            <p className="text-xs text-slate-500">Connected</p>
                                        </div>

                                        <div className="bg-red-50 rounded-xl p-3">
                                            <PhoneOff size={17} className="text-red-600 mb-2" />
                                            <p className="text-xl font-extrabold text-red-800">
                                                {employee.notConnectedCalls}
                                            </p>
                                            <p className="text-xs text-slate-500">Not Connected</p>
                                        </div>

                                        <div className="bg-amber-50 rounded-xl p-3">
                                            <Clock size={17} className="text-amber-600 mb-2" />
                                            <p className="text-xl font-extrabold text-amber-800">
                                                {employee.followUpCalls}
                                            </p>
                                            <p className="text-xs text-slate-500">Follow Ups</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between text-sm border-t border-slate-100 pt-4">
                                        <span className="text-slate-500">
                                            Remaining calls
                                        </span>
                                        <span className="font-extrabold text-slate-800">
                                            {employee.remainingCalls}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
             <Footer />
        </div>
    )
}

export default Performance
