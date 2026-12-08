
import { useEffect, useState } from 'react'
import {
    Phone, Search, RefreshCw, Calendar,
    User, Filter, MessageSquare
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import { getMyCallsAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const CallHistory = () => {
    const [calls, setCalls] = useState([])
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchCalls = async () => {
        try {
            setLoading(true)
            setError('')
            const res = await getMyCallsAPI()
            setCalls(res.data.calls || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load call history')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCalls()
    }, [])

    const filteredCalls = calls.filter(call => {
        const term = search.toLowerCase()

        const matchesSearch =
            call.lead?.customerName?.toLowerCase().includes(term) ||
            call.lead?.phone?.includes(search) ||
            call.remarks?.toLowerCase().includes(term)

        return matchesSearch &&
            (status === 'All' || call.callStatus === status)
    })

    const getStatusColor = (value) => {
        const colors = {
            Connected: 'bg-blue-100 text-blue-700',
            'Not Connected': 'bg-slate-100 text-slate-600',
            Interested: 'bg-green-100 text-green-700',
            'Not Interested': 'bg-red-100 text-red-700',
            'Follow Up': 'bg-orange-100 text-orange-700'
        }
        return colors[value] || 'bg-slate-100 text-slate-600'
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <StaffHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                    <div>
                        <p className="text-blue-600 text-sm font-semibold">STAFF PORTAL</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">
                            Call History
                        </h1>
                        <p className="text-slate-500 mt-1">Review your previous customer interactions.</p>
                    </div>

                    <button onClick={fetchCalls} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <RefreshCw size={17} /> Refresh
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Total Calls</p>
                        <h2 className="text-3xl font-bold text-slate-800 mt-2">{calls.length}</h2>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Interested</p>
                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {calls.filter(c => c.callStatus === 'Interested').length}
                        </h2>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Follow-ups</p>
                        <h2 className="text-3xl font-bold text-orange-600 mt-2">
                            {calls.filter(c => c.callStatus === 'Follow Up').length}
                        </h2>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-6">
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 text-slate-400" size={19} />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search customer, phone or remarks..."
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="relative md:w-64">
                            <Filter className="absolute left-3 top-3 text-slate-400" size={17} />
                            <select
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl bg-white outline-none focus:border-blue-500"
                            >
                                {['All', 'Connected', 'Not Connected', 'Interested', 'Not Interested', 'Follow Up'].map(s => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {error && <div className="p-4 mb-5 bg-red-50 text-red-600 rounded-xl">{error}</div>}

                {loading ? (
                    <div className="text-center py-16">
                        <RefreshCw className="animate-spin mx-auto text-blue-600" size={30} />
                        <p className="text-slate-500 mt-3">Loading calls...</p>
                    </div>
                ) : filteredCalls.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
                        <Phone size={42} className="mx-auto text-slate-300 mb-3" />
                        <h3 className="font-bold text-slate-700">No calls found</h3>
                        <p className="text-sm text-slate-500 mt-1">Your recorded calls will appear here.</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-slate-100">
                            <h2 className="font-bold text-slate-800">All Recorded Calls</h2>
                            <p className="text-sm text-slate-500 mt-1">{filteredCalls.length} records found</p>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {filteredCalls.map(call => (
                                <div key={call._id} className="p-5 hover:bg-slate-50 transition">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div className="flex items-start gap-3">
                                            <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                                <User size={21} />
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-slate-800">
                                                    {call.lead?.customerName || 'Customer'}
                                                </h3>
                                                <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                                                    <Phone size={14} /> {call.lead?.phone || 'No phone'}
                                                </p>
                                                <p className="text-xs text-slate-400 mt-1">
                                                    {call.lead?.loanType || 'Loan'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 flex-wrap">
                                            <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(call.callStatus)}`}>
                                                {call.callStatus}
                                            </span>

                                            <span className="text-xs text-slate-500 flex items-center gap-1">
                                                <Calendar size={14} />
                                                {call.callDate ? new Date(call.callDate).toLocaleString() : '-'}
                                            </span>
                                        </div>
                                    </div>

                                    {call.remarks && (
                                        <div className="mt-4 ml-0 sm:ml-14 p-3 bg-slate-50 rounded-xl flex items-start gap-2">
                                            <MessageSquare size={16} className="text-slate-400 mt-0.5 shrink-0" />
                                            <p className="text-sm text-slate-600">{call.remarks}</p>
                                        </div>
                                    )}

                                    {call.followUpDate && (
                                        <p className="mt-3 ml-0 sm:ml-14 text-xs text-orange-600 font-medium">
                                            Follow-up: {new Date(call.followUpDate).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    )
}

export default CallHistory
