
import { useEffect, useState } from 'react'
import {
    CalendarDays, Phone, Clock, Search,
    RefreshCw, User
} from 'lucide-react'

import MobileAdminHeader from '../Components/MobileAdminHeader'
import {
    getFollowUpsAPI,
    getUpcomingFollowUpsAPI
} from '../Service/apiServices'

const MobileFollowUps = () => {
    const [followUps, setFollowUps] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [error, setError] = useState('')

    const fetchFollowUps = async () => {
        try {
            setLoading(true)
            setError('')

            const [todayRes, upcomingRes] = await Promise.all([
                getFollowUpsAPI(),
                getUpcomingFollowUpsAPI()
            ])

            const todayData = todayRes.data
            const upcomingData = upcomingRes.data

            const todayFollowUps = Array.isArray(todayData)
                ? todayData
                : todayData.followUps || []

            const upcomingFollowUps = Array.isArray(upcomingData)
                ? upcomingData
                : upcomingData.followUps || []

            const combined = [
                ...todayFollowUps,
                ...upcomingFollowUps
            ]

            setFollowUps(combined)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to load follow-ups'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchFollowUps()
    }, [])

    const filteredFollowUps = followUps.filter(item => {
        const name = item.lead?.customerName || ''
        const phone = item.lead?.phone || ''

        return `${name} ${phone} ${item.staff?.name || ''}`
            .toLowerCase()
            .includes(search.toLowerCase())
    })

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">

                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Follow-ups
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Track all customer follow-up activities
                        </p>
                    </div>

                    <button
                        onClick={fetchFollowUps}
                        className="p-3 bg-white rounded-xl shadow-sm text-blue-600"
                    >
                        <RefreshCw size={19} />
                    </button>
                </div>

                <div className="bg-white rounded-xl flex items-center gap-2 px-4 py-3 shadow-sm mb-5">
                    <Search size={18} className="text-slate-400" />

                    <input
                        type="text"
                        placeholder="Search customer or staff..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="outline-none w-full text-sm"
                    />
                </div>

                <div className="bg-blue-50 rounded-xl p-4 mb-5">
                    <p className="text-sm text-blue-600">
                        Total Follow-ups
                    </p>
                    <h2 className="text-2xl font-bold text-blue-800">
                        {followUps.length}
                    </h2>
                </div>

                {error && (
                    <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">
                        {error}
                    </p>
                )}

                {loading ? (
                    <div className="text-center py-12 text-slate-500">
                        <RefreshCw className="animate-spin mx-auto mb-3" />
                        Loading follow-ups...
                    </div>
                ) : filteredFollowUps.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
                        <CalendarDays
                            className="mx-auto text-slate-400 mb-3"
                            size={35}
                        />
                        <p className="font-semibold text-slate-700">
                            No follow-ups found
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                            Scheduled follow-ups will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredFollowUps.map(item => {
                            const lead = item.lead || {}

                            return (
                                <div
                                    key={item._id}
                                    className="bg-white rounded-2xl p-4 shadow-sm"
                                >
                                    <div className="flex justify-between items-start gap-2">
                                        <div>
                                            <h2 className="font-bold text-slate-800">
                                                {lead.customerName || 'Customer'}
                                            </h2>

                                            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                                <User size={13} />
                                                {item.staff?.name || 'Staff'}
                                            </p>
                                        </div>

                                        <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                                            Follow-up
                                        </span>
                                    </div>

                                    <div className="mt-4 space-y-3 text-sm text-slate-600">
                                        <p className="flex items-center gap-2">
                                            <Phone size={15} />
                                            {lead.phone || 'Not available'}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <CalendarDays size={15} />
                                            {item.followUpDate
                                                ? new Date(item.followUpDate).toLocaleDateString('en-IN')
                                                : 'Date not available'}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <Clock size={15} />
                                            {item.remarks || 'No remarks'}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

            </main>
        </div>
    )
}

export default MobileFollowUps
