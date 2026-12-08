
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Search, Users, Eye, RefreshCw,
    Phone, IndianRupee, Filter
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import { getMyLeadsAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const MyLeads = () => {
    const [leads, setLeads] = useState([])
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchLeads = async () => {
        try {
            setLoading(true)
            setError('')
            const res = await getMyLeadsAPI()

            const data = res.data
            setLeads(Array.isArray(data) ? data : data.leads || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load leads')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLeads()
    }, [])

    const statuses = [
        'All', 'Assigned', 'Interested', 'Not Interested',
        'Follow Up', 'Documents Pending', 'Documents Verified',
        'Applied', 'Approved', 'Rejected', 'Disbursed'
    ]

    const filteredLeads = leads.filter(lead => {
        const term = search.toLowerCase()

        const matchesSearch =
            lead.customerName?.toLowerCase().includes(term) ||
            lead.phone?.includes(search) ||
            lead.email?.toLowerCase().includes(term) ||
            lead.loanType?.toLowerCase().includes(term)

        const matchesStatus = status === 'All' || lead.status === status

        return matchesSearch && matchesStatus
    })

    const getStatusColor = (value) => {
        const colors = {
            Assigned: 'bg-blue-100 text-blue-700',
            Interested: 'bg-green-100 text-green-700',
            'Not Interested': 'bg-red-100 text-red-700',
            'Follow Up': 'bg-orange-100 text-orange-700',
            'Documents Pending': 'bg-yellow-100 text-yellow-700',
            'Documents Verified': 'bg-teal-100 text-teal-700',
            Applied: 'bg-indigo-100 text-indigo-700',
            Approved: 'bg-emerald-100 text-emerald-700',
            Rejected: 'bg-red-100 text-red-700',
            Disbursed: 'bg-purple-100 text-purple-700'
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
                            My Leads
                        </h1>
                        <p className="text-slate-500 mt-1">
                            Manage your assigned customer leads.
                        </p>
                    </div>

                    <button
                        onClick={fetchLeads}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition"
                    >
                        <RefreshCw size={17} /> Refresh
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Total Leads</p>
                        <h2 className="text-3xl font-bold text-slate-800 mt-2">{leads.length}</h2>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Interested</p>
                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {leads.filter(l => l.status === 'Interested').length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Follow-ups</p>
                        <h2 className="text-3xl font-bold text-orange-600 mt-2">
                            {leads.filter(l => l.status === 'Follow Up').length}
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
                                placeholder="Search customer, phone, email..."
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                            />
                        </div>

                        <div className="relative md:w-64">
                            <Filter className="absolute left-3 top-3 text-slate-400" size={17} />
                            <select
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                                className="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500 bg-white"
                            >
                                {statuses.map(item => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="p-4 mb-5 bg-red-50 text-red-600 rounded-xl">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-16">
                        <RefreshCw className="animate-spin mx-auto text-blue-600" size={30} />
                        <p className="text-slate-500 mt-3">Loading leads...</p>
                    </div>
                ) : filteredLeads.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
                        <Users size={42} className="mx-auto text-slate-300 mb-3" />
                        <h3 className="font-bold text-slate-700">No leads found</h3>
                        <p className="text-sm text-slate-500 mt-1">
                            Try changing your search or filter.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Desktop Table */}
                        <div className="hidden md:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                        <tr>
                                            <th className="px-5 py-4">Customer</th>
                                            <th className="px-5 py-4">Loan Type</th>
                                            <th className="px-5 py-4">Amount</th>
                                            <th className="px-5 py-4">Status</th>
                                            <th className="px-5 py-4">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100">
                                        {filteredLeads.map(lead => (
                                            <tr key={lead._id} className="hover:bg-slate-50 transition">
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-slate-800">{lead.customerName}</p>
                                                    <p className="text-xs text-slate-500 mt-1">{lead.phone}</p>
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-600">{lead.loanType}</td>

                                                <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                                                    ₹{Number(lead.loanAmount || 0).toLocaleString('en-IN')}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(lead.status)}`}>
                                                        {lead.status}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <Link
                                                        to={`/staff/lead/${lead._id}`}
                                                        className="inline-flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-600 hover:text-white transition"
                                                    >
                                                        <Eye size={16} /> View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Mobile Cards */}
                        <div className="md:hidden space-y-4">
                            {filteredLeads.map(lead => (
                                <div key={lead._id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-bold text-slate-800">{lead.customerName}</h3>
                                            <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                                                <Phone size={14} /> {lead.phone}
                                            </p>
                                        </div>

                                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${getStatusColor(lead.status)}`}>
                                            {lead.status}
                                        </span>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-slate-400">Loan Type</p>
                                            <p className="text-sm font-medium text-slate-700 mt-1">{lead.loanType}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">Loan Amount</p>
                                            <p className="text-sm font-semibold text-slate-700 mt-1 flex items-center gap-1">
                                                <IndianRupee size={14} />
                                                {Number(lead.loanAmount || 0).toLocaleString('en-IN')}
                                            </p>
                                        </div>
                                    </div>

                                    <Link
                                        to={`/staff/lead/${lead._id}`}
                                        className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
                                    >
                                        <Eye size={17} /> View Details
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </main>
            <Footer />
        </div>
    )
}

export default MyLeads
