
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Search, Users, Plus, RefreshCw, Trash2,
    UserRound, Phone, Mail, MapPin, IndianRupee,
    Filter, X, CheckCircle, AlertCircle
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getAllLeadsAPI,
    getEmployeesAPI,
    assignLeadAPI,
    deleteLeadAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const AllLeads = () => {
    const [leads, setLeads] = useState([])
    const [employees, setEmployees] = useState([])
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [assigningId, setAssigningId] = useState('')
    const [selectedEmployees, setSelectedEmployees] = useState({})
    const [actionLoading, setActionLoading] = useState('')

    const statuses = [
        'New', 'Assigned', 'Interested', 'Not Interested',
        'Follow Up', 'Documents Pending', 'Documents Verified',
        'Applied', 'Approved', 'Rejected', 'Disbursed'
    ]

    const fetchData = async () => {
        try {
            setLoading(true)
            setError('')

            const [leadResponse, employeeResponse] = await Promise.all([
                getAllLeadsAPI(),
                getEmployeesAPI()
            ])

            setLeads(Array.isArray(leadResponse.data) ? leadResponse.data : [])
            setEmployees(
                Array.isArray(employeeResponse.data)
                    ? employeeResponse.data
                    : employeeResponse.data?.employees || []
            )
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load leads')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const filteredLeads = useMemo(() => {
        return leads.filter((lead) => {
            const keyword = search.toLowerCase()

            const matchesSearch =
                lead.customerName?.toLowerCase().includes(keyword) ||
                lead.phone?.includes(keyword) ||
                lead.email?.toLowerCase().includes(keyword) ||
                lead.loanType?.toLowerCase().includes(keyword)

            const matchesStatus =
                statusFilter === 'All' || lead.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [leads, search, statusFilter])

    const handleAssign = async (leadId) => {
        const employeeId = selectedEmployees[leadId]

        if (!employeeId) {
            alert('Please select an employee')
            return
        }

        try {
            setActionLoading(leadId)
            await assignLeadAPI(leadId, { employeeId })
            await fetchData()
            setAssigningId('')
        } catch (err) {
            alert(err.response?.data?.message || 'Lead assignment failed')
        } finally {
            setActionLoading('')
        }
    }

    const handleDelete = async (leadId) => {
        if (!window.confirm('Are you sure you want to delete this lead?')) return

        try {
            setActionLoading(leadId)
            await deleteLeadAPI(leadId)
            setLeads(prev => prev.filter(lead => lead._id !== leadId))
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to delete lead')
        } finally {
            setActionLoading('')
        }
    }

    const getStatusStyle = (status) => {
        const styles = {
            New: 'bg-blue-50 text-blue-700',
            Assigned: 'bg-indigo-50 text-indigo-700',
            Interested: 'bg-green-50 text-green-700',
            'Not Interested': 'bg-red-50 text-red-700',
            'Follow Up': 'bg-amber-50 text-amber-700',
            'Documents Pending': 'bg-orange-50 text-orange-700',
            'Documents Verified': 'bg-emerald-50 text-emerald-700',
            Applied: 'bg-purple-50 text-purple-700',
            Approved: 'bg-green-100 text-green-800',
            Rejected: 'bg-red-100 text-red-800',
            Disbursed: 'bg-teal-50 text-teal-700'
        }
        return styles[status] || 'bg-slate-100 text-slate-700'
    }

    const formatAmount = (amount) =>
        Number(amount || 0).toLocaleString('en-IN')

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
                    <div>
                        <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">
                            Lead Management
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">
                            All Leads
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Manage, search and assign your customer leads.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={fetchData}
                            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-blue-200 bg-white text-blue-700 font-semibold hover:bg-blue-50 transition"
                        >
                            <RefreshCw size={18} />
                            Refresh
                        </button>

                        <Link
                            to="/admin/create-lead"
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 transition"
                        >
                            <Plus size={19} />
                            Add Lead
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-medium">Total Leads</p>
                                <h2 className="text-3xl font-extrabold text-slate-800 mt-2">
                                    {leads.length}
                                </h2>
                            </div>
                            <div className="p-4 rounded-2xl bg-blue-100 text-blue-700">
                                <Users size={26} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-medium">Assigned Leads</p>
                                <h2 className="text-3xl font-extrabold text-indigo-700 mt-2">
                                    {leads.filter(l => l.assignedTo).length}
                                </h2>
                            </div>
                            <div className="p-4 rounded-2xl bg-indigo-100 text-indigo-700">
                                <UserRound size={26} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-medium">New Leads</p>
                                <h2 className="text-3xl font-extrabold text-emerald-700 mt-2">
                                    {leads.filter(l => l.status === 'New').length}
                                </h2>
                            </div>
                            <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-700">
                                <CheckCircle size={26} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search customer, phone, email or loan type..."
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>

                        <div className="relative md:w-64">
                            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                                className="w-full appearance-none pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="All">All Statuses</option>
                                {statuses.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 text-sm text-slate-500">
                        <span>{filteredLeads.length} leads found</span>
                        {(search || statusFilter !== 'All') && (
                            <button
                                onClick={() => {
                                    setSearch('')
                                    setStatusFilter('All')
                                }}
                                className="flex items-center gap-1 text-blue-600 font-semibold hover:text-indigo-700"
                            >
                                <X size={15} /> Clear filters
                            </button>
                        )}
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2">
                        <AlertCircle size={20} /> {error}
                    </div>
                )}

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">Customer Leads</h2>
                            <p className="text-sm text-slate-500 mt-1">Complete lead information</p>
                        </div>
                        <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-bold">
                            {filteredLeads.length} Records
                        </span>
                    </div>

                    {loading ? (
                        <div className="py-20 text-center text-blue-600 font-semibold">
                            <RefreshCw className="animate-spin mx-auto mb-3" size={30} />
                            Loading leads...
                        </div>
                    ) : filteredLeads.length === 0 ? (
                        <div className="py-20 text-center">
                            <Users size={45} className="mx-auto text-slate-300 mb-3" />
                            <h3 className="text-lg font-bold text-slate-700">No leads found</h3>
                            <p className="text-slate-500 text-sm mt-1">Try changing your search or filters.</p>
                        </div>
                    ) : (
                        <>
                            <div className="hidden lg:block overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                        <tr>
                                            <th className="px-5 py-4">Customer</th>
                                            <th className="px-5 py-4">Loan Details</th>
                                            <th className="px-5 py-4">Assigned To</th>
                                            <th className="px-5 py-4">Status</th>
                                            <th className="px-5 py-4">Assign Staff</th>
                                            <th className="px-5 py-4 text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {filteredLeads.map(lead => (
                                            <tr key={lead._id} className="hover:bg-blue-50/50 transition">
                                                <td className="px-5 py-4">
                                                    <p className="font-bold text-slate-800">{lead.customerName}</p>
                                                    <p className="text-sm text-slate-500 flex items-center gap-1 mt-1"><Phone size={13} /> {lead.phone}</p>
                                                    {lead.email && <p className="text-sm text-slate-500 flex items-center gap-1 mt-1"><Mail size={13} /> {lead.email}</p>}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-slate-700">{lead.loanType}</p>
                                                    <p className="text-sm text-slate-500 flex items-center gap-1 mt-1"><IndianRupee size={13} /> {formatAmount(lead.loanAmount)}</p>
                                                </td>
                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    {lead.assignedTo?.name || 'Not assigned'}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(lead.status)}`}>
                                                        {lead.status}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex gap-2 min-w-56">
                                                        <select
                                                            value={selectedEmployees[lead._id] || lead.assignedTo?._id || ''}
                                                            onChange={e => setSelectedEmployees(prev => ({ ...prev, [lead._id]: e.target.value }))}
                                                            className="min-w-0 flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                                        >
                                                            <option value="">Select staff</option>
                                                            {employees.map(emp => (
                                                                <option key={emp._id} value={emp._id}>{emp.name}</option>
                                                            ))}
                                                        </select>
                                                        <button
                                                            onClick={() => handleAssign(lead._id)}
                                                            disabled={actionLoading === lead._id}
                                                            className="px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-indigo-700 disabled:opacity-50 transition"
                                                        >
                                                            {actionLoading === lead._id ? '...' : 'Assign'}
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 text-center">
                                                    <button
                                                        onClick={() => handleDelete(lead._id)}
                                                        disabled={actionLoading === lead._id}
                                                        className="p-2.5 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 transition"
                                                        title="Delete lead"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="lg:hidden p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredLeads.map(lead => (
                                    <div key={lead._id} className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition">
                                        <div className="flex justify-between items-start gap-3">
                                            <div>
                                                <h3 className="font-bold text-slate-800">{lead.customerName}</h3>
                                                <p className="text-sm text-slate-500 flex items-center gap-1 mt-2"><Phone size={14} /> {lead.phone}</p>
                                            </div>
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getStatusStyle(lead.status)}`}>
                                                {lead.status}
                                            </span>
                                        </div>

                                        {lead.email && <p className="text-sm text-slate-500 flex items-center gap-2 mt-3"><Mail size={14} /> {lead.email}</p>}
                                        {lead.address && <p className="text-sm text-slate-500 flex items-center gap-2 mt-2"><MapPin size={14} /> {lead.address}</p>}

                                        <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                                            <p className="font-semibold text-blue-800">{lead.loanType}</p>
                                            <p className="text-sm text-blue-700 mt-1">₹ {formatAmount(lead.loanAmount)}</p>
                                        </div>

                                        <p className="text-sm text-slate-600 mt-3">
                                            Assigned: <strong>{lead.assignedTo?.name || 'Not assigned'}</strong>
                                        </p>

                                        <div className="mt-4 flex flex-col sm:flex-row gap-2">
                                            <select
                                                value={selectedEmployees[lead._id] || lead.assignedTo?._id || ''}
                                                onChange={e => setSelectedEmployees(prev => ({ ...prev, [lead._id]: e.target.value }))}
                                                className="flex-1 min-w-0 px-3 py-2.5 rounded-lg border border-slate-200 text-sm"
                                            >
                                                <option value="">Select staff</option>
                                                {employees.map(emp => (
                                                    <option key={emp._id} value={emp._id}>{emp.name}</option>
                                                ))}
                                            </select>
                                            <button
                                                onClick={() => handleAssign(lead._id)}
                                                disabled={actionLoading === lead._id}
                                                className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm disabled:opacity-50"
                                            >
                                                {actionLoading === lead._id ? 'Assigning...' : 'Assign'}
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => handleDelete(lead._id)}
                                            disabled={actionLoading === lead._id}
                                            className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition"
                                        >
                                            <Trash2 size={16} /> Delete Lead
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </main>
             <Footer />
        </div>
    )
}

export default AllLeads
