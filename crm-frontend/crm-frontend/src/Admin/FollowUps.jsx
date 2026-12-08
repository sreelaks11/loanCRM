
import { useEffect, useState } from 'react'
import {
    CalendarClock, Clock, Search, RefreshCw,
    Phone, User, CalendarDays, AlertCircle,
    CheckCircle, ArrowUpRight
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getFollowUpsAPI,
    getUpcomingFollowUpsAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const FollowUps = () => {
    const [followUps, setFollowUps] = useState([])
    const [upcoming, setUpcoming] = useState([])
    const [activeTab, setActiveTab] = useState('due')
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchFollowUps = async () => {
        try {
            setLoading(true)
            setError('')

            const [dueResponse, upcomingResponse] = await Promise.all([
                getFollowUpsAPI(),
                getUpcomingFollowUpsAPI()
            ])

            setFollowUps(
                Array.isArray(dueResponse.data) ? dueResponse.data : []
            )

            setUpcoming(
                Array.isArray(upcomingResponse.data) ? upcomingResponse.data : []
            )
        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to load follow-ups'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchFollowUps()
    }, [])

    const currentList = activeTab === 'due' ? followUps : upcoming

    const filteredList = currentList.filter(item => {
        const name = item.lead?.customerName || ''
        const phone = item.lead?.phone || ''
        const staff = item.staff?.name || ''

        return (
            name.toLowerCase().includes(search.toLowerCase()) ||
            phone.includes(search) ||
            staff.toLowerCase().includes(search.toLowerCase())
        )
    })

    const formatDate = (date) => {
        if (!date) return 'Not scheduled'

        return new Date(date).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const isOverdue = (date) => {
        return date && new Date(date) < new Date()
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm text-blue-600 font-bold uppercase tracking-widest">
                            Customer Management
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Follow-ups
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Track overdue and upcoming customer callbacks.
                        </p>
                    </div>

                    <button
                        onClick={fetchFollowUps}
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 transition"
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>
                </div>

                {/* SUMMARY */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">
                                    Due / Overdue Follow-ups
                                </p>
                                <h2 className="text-3xl font-extrabold text-red-600 mt-2">
                                    {followUps.length}
                                </h2>
                            </div>
                            <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
                                <AlertCircle size={26} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">
                                    Upcoming Follow-ups
                                </p>
                                <h2 className="text-3xl font-extrabold text-blue-700 mt-2">
                                    {upcoming.length}
                                </h2>
                            </div>
                            <div className="p-4 bg-blue-50 text-blue-700 rounded-2xl">
                                <CalendarClock size={26} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* TABS */}
                <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-2 mb-6">
                    <button
                        onClick={() => setActiveTab('due')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition ${
                            activeTab === 'due'
                                ? 'bg-red-600 text-white shadow-md'
                                : 'text-slate-600 hover:bg-slate-50'
                        }`}
                    >
                        <AlertCircle size={18} />
                        Due / Overdue ({followUps.length})
                    </button>

                    <button
                        onClick={() => setActiveTab('upcoming')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition ${
                            activeTab === 'upcoming'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-slate-600 hover:bg-slate-50'
                        }`}
                    >
                        <CalendarClock size={18} />
                        Upcoming ({upcoming.length})
                    </button>
                </div>

                {/* SEARCH */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6">
                    <div className="relative">
                        <Search
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search customer, phone or staff..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* FOLLOW-UP LIST */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <h2 className="text-lg font-extrabold text-slate-800">
                            {activeTab === 'due' ? 'Due Follow-ups' : 'Upcoming Follow-ups'}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {filteredList.length} records found
                        </p>
                    </div>

                    {loading ? (
                        <div className="py-16 text-center text-blue-600">
                            <RefreshCw size={28} className="animate-spin mx-auto mb-3" />
                            Loading follow-ups...
                        </div>
                    ) : error ? (
                        <div className="py-16 text-center text-red-600">
                            {error}
                        </div>
                    ) : filteredList.length === 0 ? (
                        <div className="py-16 text-center text-slate-500">
                            <CheckCircle size={42} className="mx-auto mb-3 text-slate-300" />
                            No follow-ups found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-5">
                            {filteredList.map(item => (
                                <div
                                    key={item._id}
                                    className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="text-lg font-extrabold text-slate-800">
                                                {item.lead?.customerName || 'Unknown Customer'}
                                            </h3>
                                            <p className="text-sm text-slate-500 mt-1">
                                                {item.lead?.loanType || 'Loan type not available'}
                                            </p>
                                        </div>

                                        <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${
                                            activeTab === 'due'
                                                ? 'bg-red-50 text-red-700'
                                                : 'bg-blue-50 text-blue-700'
                                        }`}>
                                            {activeTab === 'due' ? 'Due' : 'Upcoming'}
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-3 text-sm text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <Phone size={17} className="text-blue-600 shrink-0" />
                                            <span>{item.lead?.phone || 'No phone number'}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <User size={17} className="text-blue-600 shrink-0" />
                                            <span>Assigned Staff: {item.staff?.name || 'Unknown'}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <CalendarDays size={17} className="text-blue-600 shrink-0" />
                                            <span>{formatDate(item.followUpDate)}</span>
                                        </div>

                                        {item.lead?.loanAmount != null && (
                                            <div className="flex items-center gap-2">
                                                <ArrowUpRight size={17} className="text-blue-600 shrink-0" />
                                                <span>Loan Amount: ₹{Number(item.lead.loanAmount).toLocaleString('en-IN')}</span>
                                            </div>
                                        )}
                                    </div>

                                    {item.remarks && (
                                        <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                            <p className="text-xs font-bold text-slate-500 mb-1">
                                                LAST REMARKS
                                            </p>
                                            <p className="text-sm text-slate-700">
                                                {item.remarks}
                                            </p>
                                        </div>
                                    )}

                                    {activeTab === 'due' && isOverdue(item.followUpDate) && (
                                        <div className="mt-4 flex items-center gap-2 text-sm font-bold text-red-600">
                                            <Clock size={16} />
                                            Follow-up date has passed
                                        </div>
                                    )}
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

export default FollowUps
