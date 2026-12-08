
import { useEffect, useState } from 'react'
import {
    CalendarClock, Search, RefreshCw, Phone,
    User, Clock, MessageSquare
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import {
    getFollowUpsAPI,
    getUpcomingFollowUpsAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const FollowUps = () => {
    const [followUps, setFollowUps] = useState([])
    const [upcoming, setUpcoming] = useState([])
    const [search, setSearch] = useState('')
    const [activeTab, setActiveTab] = useState('today')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchFollowUps = async () => {
        try {
            setLoading(true)
            setError('')

            const [todayRes, upcomingRes] = await Promise.all([
                getFollowUpsAPI(),
                getUpcomingFollowUpsAPI()
            ])

            setFollowUps(
                Array.isArray(todayRes.data)
                    ? todayRes.data
                    : todayRes.data.followUps || []
            )

            setUpcoming(
                Array.isArray(upcomingRes.data)
                    ? upcomingRes.data
                    : upcomingRes.data.followUps || []
            )
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load follow-ups')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchFollowUps()
    }, [])

    const currentList = activeTab === 'today' ? followUps : upcoming

    const filteredList = currentList.filter(item =>
        item.lead?.customerName?.toLowerCase().includes(search.toLowerCase()) ||
        item.lead?.phone?.includes(search) ||
        item.remarks?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="min-h-screen bg-slate-50">
            <StaffHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                    <div>
                        <p className="text-blue-600 text-sm font-semibold">STAFF PORTAL</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">
                            Follow-ups
                        </h1>
                        <p className="text-slate-500 mt-1">Manage your customer follow-up schedule.</p>
                    </div>

                    <button onClick={fetchFollowUps} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <RefreshCw size={17} /> Refresh
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Today's Follow-ups</p>
                                <h2 className="text-3xl font-bold text-slate-800 mt-2">{followUps.length}</h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                                <CalendarClock size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Upcoming Follow-ups</p>
                                <h2 className="text-3xl font-bold text-slate-800 mt-2">{upcoming.length}</h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                <Clock size={23} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-6">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={() => setActiveTab('today')}
                            className={`flex-1 py-3 rounded-xl font-semibold transition ${activeTab === 'today' ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                        >
                            Today's Follow-ups ({followUps.length})
                        </button>

                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`flex-1 py-3 rounded-xl font-semibold transition ${activeTab === 'upcoming' ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                        >
                            Upcoming ({upcoming.length})
                        </button>
                    </div>

                    <div className="relative mt-4">
                        <Search className="absolute left-3 top-3 text-slate-400" size={19} />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search customer name, phone or remarks..."
                            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                {error && <div className="p-4 mb-5 bg-red-50 text-red-600 rounded-xl">{error}</div>}

                {loading ? (
                    <div className="text-center py-16">
                        <RefreshCw className="animate-spin mx-auto text-blue-600" size={30} />
                        <p className="text-slate-500 mt-3">Loading follow-ups...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
                        <CalendarClock size={42} className="mx-auto text-slate-300 mb-3" />
                        <h3 className="font-bold text-slate-700">No follow-ups found</h3>
                        <p className="text-sm text-slate-500 mt-1">Your scheduled follow-ups will appear here.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {filteredList.map(item => (
                            <div key={item._id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <User size={21} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800">
                                                {item.lead?.customerName || 'Customer'}
                                            </h3>
                                            <p className="text-sm text-slate-500">{item.lead?.loanType || 'Loan'}</p>
                                        </div>
                                    </div>

                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700">
                                        Follow Up
                                    </span>
                                </div>

                                <div className="mt-5 space-y-3">
                                    <p className="flex items-center gap-2 text-sm text-slate-600">
                                        <Phone size={16} className="text-blue-500" />
                                        {item.lead?.phone || 'No phone number'}
                                    </p>

                                    <p className="flex items-center gap-2 text-sm text-slate-600">
                                        <CalendarClock size={16} className="text-orange-500" />
                                        {item.followUpDate
                                            ? new Date(item.followUpDate).toLocaleString()
                                            : 'Date not available'}
                                    </p>

                                    {item.remarks && (
                                        <p className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">
                                            <MessageSquare size={16} className="text-slate-400 mt-0.5 shrink-0" />
                                            {item.remarks}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    )
}

export default FollowUps
