
import { useEffect, useState } from 'react'
import {
    Target, Phone, CheckCircle, Clock,
    TrendingUp, RefreshCw, Activity
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import {
    getDailyPerformanceAPI,
    getMyCallsAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const MyPerformance = () => {
    const [performance, setPerformance] = useState(null)
    const [calls, setCalls] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchPerformance = async () => {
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
            setError(err.response?.data?.message || 'Failed to load performance')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPerformance()
    }, [])

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const todaysCalls = calls.filter(call =>
        call.callDate && new Date(call.callDate) >= today
    )

    const interested = todaysCalls.filter(c => c.callStatus === 'Interested').length
    const notInterested = todaysCalls.filter(c => c.callStatus === 'Not Interested').length
    const followUps = todaysCalls.filter(c => c.callStatus === 'Follow Up').length
    const notConnected = todaysCalls.filter(c => c.callStatus === 'Not Connected').length

    const stats = [
        { label: 'Interested', value: interested, icon: CheckCircle, color: 'text-green-600 bg-green-100' },
        { label: 'Not Interested', value: notInterested, icon: Activity, color: 'text-red-600 bg-red-100' },
        { label: 'Follow-ups', value: followUps, icon: Clock, color: 'text-orange-600 bg-orange-100' },
        { label: 'Not Connected', value: notConnected, icon: Phone, color: 'text-slate-600 bg-slate-100' }
    ]

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50">
                <StaffHeader />
                <div className="text-center py-20">
                    <RefreshCw className="animate-spin mx-auto text-blue-600" size={30} />
                    <p className="text-slate-500 mt-3">Loading performance...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <StaffHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                    <div>
                        <p className="text-blue-600 text-sm font-semibold">STAFF PORTAL</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">
                            My Performance
                        </h1>
                        <p className="text-slate-500 mt-1">Track your daily calling activity and target.</p>
                    </div>

                    <button onClick={fetchPerformance} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <RefreshCw size={17} /> Refresh
                    </button>
                </div>

                {error && (
                    <div className="p-4 mb-5 bg-red-50 text-red-600 rounded-xl">{error}</div>
                )}

                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-blue-200 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div>
                            <p className="text-blue-100 font-medium">Today's Call Target</p>
                            <h2 className="text-4xl sm:text-5xl font-bold mt-3">
                                {performance?.completedCalls || 0}
                                <span className="text-xl text-blue-100 font-medium"> / {performance?.dailyTarget || 0}</span>
                            </h2>
                            <p className="text-blue-100 mt-2">
                                {performance?.remainingCalls || 0} calls remaining
                            </p>
                        </div>

                        <div className="w-20 h-20 rounded-2xl bg-white/15 flex items-center justify-center">
                            <Target size={42} />
                        </div>
                    </div>

                    <div className="mt-7">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-blue-100">Target Progress</span>
                            <span className="font-bold">{performance?.percentage || 0}%</span>
                        </div>
                        <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white rounded-full transition-all duration-700"
                                style={{ width: `${performance?.percentage || 0}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500">Calls Today</p>
                                <h3 className="text-3xl font-bold text-slate-800 mt-2">{performance?.completedCalls || 0}</h3>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                <Phone size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500">Daily Target</p>
                                <h3 className="text-3xl font-bold text-slate-800 mt-2">{performance?.dailyTarget || 0}</h3>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                <Target size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500">Remaining</p>
                                <h3 className="text-3xl font-bold text-orange-600 mt-2">{performance?.remainingCalls || 0}</h3>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                                <Clock size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500">Completion</p>
                                <h3 className="text-3xl font-bold text-green-600 mt-2">{performance?.percentage || 0}%</h3>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                                <TrendingUp size={23} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">
                    <h2 className="text-lg font-bold text-slate-800 mb-5">Today's Call Breakdown</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map(item => (
                            <div key={item.label} className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-500">{item.label}</p>
                                        <h3 className="text-2xl font-bold text-slate-800 mt-2">{item.value}</h3>
                                    </div>
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color}`}>
                                        <item.icon size={20} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default MyPerformance
