
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Phone, Users, Target, CheckCircle, Clock,
    ArrowRight, TrendingUp, PhoneCall, RefreshCw
} from 'lucide-react'
import AdminHeader from '../Components/StaffHeader'
import {
    getDailyPerformanceAPI,
    getMyCallsAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const StaffDashboard = () => {
    const [performance, setPerformance] = useState({
        dailyTarget: 100,
        completedCalls: 0,
        remainingCalls: 100,
        percentage: 0
    })

    const [calls, setCalls] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const user = JSON.parse(sessionStorage.getItem('user') || '{}')

    const loadDashboard = async () => {
        try {
            setLoading(true)
            setError('')

            const [performanceRes, callsRes] = await Promise.all([
                getDailyPerformanceAPI(),
                getMyCallsAPI()
            ])

            setPerformance(performanceRes.data)
            setCalls(callsRes.data.calls || [])
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Dashboard data could not be loaded'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadDashboard()
    }, [])

    const connectedCalls = calls.filter(call =>
        ['Connected', 'Interested', 'Not Interested', 'Follow Up']
            .includes(call.callStatus)
    ).length

    const followUps = calls.filter(
        call => call.callStatus === 'Follow Up'
    ).length

    const stats = [
        {
            title: "Today's Calls",
            value: performance.completedCalls,
            icon: Phone,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            title: 'Daily Target',
            value: performance.dailyTarget,
            icon: Target,
            color: 'bg-purple-100 text-purple-600'
        },
        {
            title: 'Remaining Calls',
            value: performance.remainingCalls,
            icon: Clock,
            color: 'bg-orange-100 text-orange-600'
        },
        {
            title: 'Connected Calls',
            value: connectedCalls,
            icon: CheckCircle,
            color: 'bg-green-100 text-green-600'
        }
    ]

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <RefreshCw className="animate-spin text-blue-600 mx-auto mb-3" size={32} />
                    <p className="text-slate-500 font-medium">Loading dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Welcome */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <p className="text-blue-600 font-semibold text-sm mb-1">
                            STAFF PORTAL
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                            Welcome back, {user.name || 'Staff'}!
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Track your calls and manage your assigned leads.
                        </p>
                    </div>

                    <button
                        onClick={loadDashboard}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition shadow-sm"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl">
                        {error}
                    </div>
                )}

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                    {stats.map((item, index) => {
                        const Icon = item.icon

                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
                            >
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-sm text-slate-500 font-medium">
                                            {item.title}
                                        </p>
                                        <h2 className="text-3xl font-bold text-slate-800 mt-3">
                                            {item.value}
                                        </h2>
                                    </div>

                                    <div className={`p-3 rounded-xl ${item.color}`}>
                                        <Icon size={24} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Daily Target */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Target size={20} />
                                <p className="font-semibold">Daily Call Target</p>
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-bold">
                                {performance.percentage}%
                            </h2>
                            <p className="text-blue-100 text-sm mt-2">
                                {performance.completedCalls} of {performance.dailyTarget} calls completed
                            </p>
                        </div>

                        <div className="text-left sm:text-right">
                            <p className="text-blue-100 text-sm">Calls remaining</p>
                            <h2 className="text-4xl font-bold mt-1">
                                {performance.remainingCalls}
                            </h2>
                        </div>
                    </div>

                    <div className="w-full bg-blue-400/40 rounded-full h-3 overflow-hidden">
                        <div
                            className="bg-white h-3 rounded-full transition-all duration-700"
                            style={{
                                width: `${Math.min(performance.percentage || 0, 100)}%`
                            }}
                        />
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-slate-800 mb-5">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        <Link
                            to="/staff/leads"
                            className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition"
                        >
                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                                <Users size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 text-lg">
                                My Leads
                            </h3>
                            <p className="text-sm text-slate-500 mt-2">
                                View assigned customers and manage leads.
                            </p>
                            <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm mt-5">
                                View Leads
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                            </div>
                        </Link>

                        <Link
                            to="/staff/calls"
                            className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-green-200 transition"
                        >
                            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center mb-4">
                                <PhoneCall size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 text-lg">
                                Call History
                            </h3>
                            <p className="text-sm text-slate-500 mt-2">
                                View your previous customer calls.
                            </p>
                            <div className="flex items-center gap-2 text-green-600 font-semibold text-sm mt-5">
                                View Calls
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                            </div>
                        </Link>

                        <Link
                            to="/staff/follow-ups"
                            className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-orange-200 transition"
                        >
                            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                                <Clock size={24} />
                            </div>
                            <h3 className="font-bold text-slate-800 text-lg">
                                Follow-ups
                            </h3>
                            <p className="text-sm text-slate-500 mt-2">
                                Keep track of customers to contact again.
                            </p>
                            <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm mt-5">
                                View Follow-ups
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                            </div>
                        </Link>

                    </div>
                </div>

                {/* Recent Calls */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 border-b border-slate-100">
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                Recent Calls
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Your latest customer interactions
                            </p>
                        </div>

                        <Link
                            to="/staff/calls"
                            className="text-blue-600 text-sm font-semibold flex items-center gap-2 hover:gap-3 transition"
                        >
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    {calls.length === 0 ? (
                        <div className="text-center py-12">
                            <Phone size={35} className="mx-auto text-slate-300 mb-3" />
                            <p className="text-slate-500 font-medium">
                                No calls recorded yet.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {calls.slice(0, 5).map(call => (
                                <div
                                    key={call._id}
                                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition"
                                >
                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {call.lead?.customerName || 'Customer'}
                                        </h3>
                                        <p className="text-sm text-slate-500 mt-1">
                                            {call.lead?.phone || 'No phone'} 
                                            {' • '}
                                            {call.lead?.loanType || 'Loan'}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between sm:justify-end gap-4">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                                            call.callStatus === 'Interested'
                                                ? 'bg-green-100 text-green-700'
                                                : call.callStatus === 'Not Interested'
                                                ? 'bg-red-100 text-red-700'
                                                : call.callStatus === 'Follow Up'
                                                ? 'bg-orange-100 text-orange-700'
                                                : call.callStatus === 'Connected'
                                                ? 'bg-blue-100 text-blue-700'
                                                : 'bg-slate-100 text-slate-600'
                                        }`}>
                                            {call.callStatus}
                                        </span>

                                        <span className="text-xs text-slate-400">
                                            {call.callDate
                                                ? new Date(call.callDate).toLocaleDateString()
                                                : ''}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Performance link */}
                <Link
                    to="/staff/performance"
                    className="mt-6 flex items-center justify-between gap-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
                            <TrendingUp size={22} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">
                                My Performance
                            </h3>
                            <p className="text-sm text-slate-500">
                                View your daily call performance.
                            </p>
                        </div>
                    </div>
                    <ArrowRight className="text-blue-600" />
                </Link>

            </main>
            <Footer />
        </div>
    )
}

export default StaffDashboard
