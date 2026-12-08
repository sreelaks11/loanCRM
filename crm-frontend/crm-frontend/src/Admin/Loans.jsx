
import { useEffect, useState } from 'react'
import {
    Wallet, Plus, Search, RefreshCw, X,
    IndianRupee, User, Phone, CalendarDays,
    ChevronDown, FileText
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getLoansAPI,
    createLoanAPI,
    updateLoanStatusAPI,
    getAllLeadsAPI,
    getBanksAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const STATUSES = [
    'Applied',
    'Processing',
    'Approved',
    'Rejected',
    'Disbursed',
    'Closed'
]

const statusStyles = {
    Applied: 'bg-blue-50 text-blue-700',
    Processing: 'bg-amber-50 text-amber-700',
    Approved: 'bg-emerald-50 text-emerald-700',
    Rejected: 'bg-red-50 text-red-700',
    Disbursed: 'bg-violet-50 text-violet-700',
    Closed: 'bg-slate-100 text-slate-600'
}

const Loans = () => {
    const [loans, setLoans] = useState([])
    const [leads, setLeads] = useState([])
    const [banks, setBanks] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [showForm, setShowForm] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [remarks, setRemarks] = useState({})

    const [form, setForm] = useState({
        leadId: '',
        bankName: '',
        schemeName: '',
        loanAmount: ''
    })

    const fetchData = async () => {
        try {
            setLoading(true)
            setError('')

            const [loanRes, leadRes, bankRes] = await Promise.all([
                getLoansAPI(),
                getAllLeadsAPI(),
                getBanksAPI()
            ])

            setLoans(Array.isArray(loanRes.data) ? loanRes.data : [])
            setLeads(Array.isArray(leadRes.data) ? leadRes.data : [])
            setBanks(Array.isArray(bankRes.data) ? bankRes.data : [])
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load loan details')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleCreateLoan = async (e) => {
        e.preventDefault()

        if (!form.leadId || !form.bankName || Number(form.loanAmount) <= 0) {
            alert('Please fill all required fields')
            return
        }

        try {
            setSaving(true)

            await createLoanAPI({
                leadId: form.leadId,
                bankName: form.bankName,
                schemeName: form.schemeName,
                loanAmount: Number(form.loanAmount)
            })

            setForm({
                leadId: '',
                bankName: '',
                schemeName: '',
                loanAmount: ''
            })

            setShowForm(false)
            await fetchData()
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to create loan')
        } finally {
            setSaving(false)
        }
    }

    const handleStatusChange = async (loan, status) => {
        try {
            await updateLoanStatusAPI(loan._id, {
                status,
                remarks: remarks[loan._id] ?? loan.remarks ?? ''
            })

            await fetchData()
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to update loan status')
        }
    }

    const filteredLoans = loans.filter(loan => {
        const customer = loan.lead?.customerName || ''
        const phone = loan.lead?.phone || ''
        const bank = loan.bankName || ''

        const matchesSearch =
            customer.toLowerCase().includes(search.toLowerCase()) ||
            phone.includes(search) ||
            bank.toLowerCase().includes(search.toLowerCase()) ||
            (loan.schemeName || '').toLowerCase().includes(search.toLowerCase())

        return matchesSearch &&
            (statusFilter === 'All' || loan.status === statusFilter)
    })

    const totalAmount = loans.reduce(
        (sum, loan) => sum + Number(loan.loanAmount || 0), 0
    )

    const approvedCount = loans.filter(
        loan => ['Approved', 'Disbursed'].includes(loan.status)
    ).length

    const formatAmount = amount =>
        `₹${Number(amount || 0).toLocaleString('en-IN')}`

    const handleBankChange = (bankName) => {
        setForm(prev => ({
            ...prev,
            bankName,
            schemeName: ''
        }))
    }

    const selectedBank = banks.find(
        bank => bank.bankName === form.bankName
    )

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Loan Management
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Loan Applications
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Create applications and track their progress.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={fetchData}
                            className="p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
                        >
                            <RefreshCw size={19} />
                        </button>

                        <button
                            onClick={() => setShowForm(true)}
                            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition"
                        >
                            <Plus size={19} />
                            New Application
                        </button>
                    </div>
                </div>

                {/* SUMMARY */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {[
                        {
                            label: 'Total Applications',
                            value: loans.length,
                            icon: FileText
                        },
                        {
                            label: 'Approved / Disbursed',
                            value: approvedCount,
                            icon: Wallet
                        },
                        {
                            label: 'Total Loan Amount',
                            value: formatAmount(totalAmount),
                            icon: IndianRupee
                        }
                    ].map((item, index) => {
                        const Icon = item.icon

                        return (
                            <div key={index} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition">
                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-500">
                                            {item.label}
                                        </p>
                                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-2">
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

                {/* FILTERS */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col lg:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search customer, phone, bank or scheme..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="All">All Status</option>
                        {STATUSES.map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>

                {/* LOAN LIST */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <h2 className="text-lg font-extrabold text-slate-800">
                            All Loan Applications
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {filteredLoans.length} applications found
                        </p>
                    </div>

                    {loading ? (
                        <div className="py-16 text-center text-blue-600">
                            <RefreshCw size={28} className="animate-spin mx-auto mb-3" />
                            Loading applications...
                        </div>
                    ) : error ? (
                        <div className="py-16 text-center text-red-600">
                            {error}
                        </div>
                    ) : filteredLoans.length === 0 ? (
                        <div className="py-16 text-center text-slate-500">
                            <Wallet size={42} className="mx-auto mb-3 text-slate-300" />
                            No loan applications found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 p-5">
                            {filteredLoans.map(loan => (
                                <div key={loan._id} className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="text-lg font-extrabold text-slate-800">
                                                {loan.lead?.customerName || 'Unknown Customer'}
                                            </h3>
                                            <p className="text-sm text-slate-500 mt-1">
                                                {loan.bankName} {loan.schemeName && `• ${loan.schemeName}`}
                                            </p>
                                        </div>

                                        <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${statusStyles[loan.status] || 'bg-slate-100 text-slate-600'}`}>
                                            {loan.status}
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-3 text-sm text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <Phone size={17} className="text-blue-600" />
                                            {loan.lead?.phone || 'No phone number'}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <IndianRupee size={17} className="text-blue-600" />
                                            <strong className="text-slate-800">
                                                {formatAmount(loan.loanAmount)}
                                            </strong>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <CalendarDays size={17} className="text-blue-600" />
                                            {new Date(loan.createdAt).toLocaleDateString('en-IN')}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <User size={17} className="text-blue-600" />
                                            Created by: {loan.createdBy?.name || 'Unknown'}
                                        </div>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                                        <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                                            Update Application Status
                                        </label>

                                        <div className="relative">
                                            <select
                                                value={loan.status}
                                                onChange={e => handleStatusChange(loan, e.target.value)}
                                                className="w-full appearance-none px-4 py-3 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                {STATUSES.map(status => (
                                                    <option key={status} value={status}>
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown size={17} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                        </div>

                                        <textarea
                                            rows="2"
                                            value={remarks[loan._id] ?? loan.remarks ?? ''}
                                            onChange={e => setRemarks(prev => ({
                                                ...prev,
                                                [loan._id]: e.target.value
                                            }))}
                                            placeholder="Application remarks..."
                                            className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
                                        />

                                        <button
                                            onClick={() => handleStatusChange(loan, loan.status)}
                                            className="w-full py-2.5 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-900 transition"
                                        >
                                            Save Remarks
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* CREATE LOAN MODAL */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4 overflow-y-auto">
                    <form
                        onSubmit={handleCreateLoan}
                        className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl my-auto"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-extrabold text-slate-800">
                                    New Loan Application
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    Enter the customer and loan details.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="p-2 rounded-lg hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-bold text-slate-700">
                                    Select Customer Lead *
                                </label>
                                <select
                                    required
                                    value={form.leadId}
                                    onChange={e => setForm(prev => ({
                                        ...prev,
                                        leadId: e.target.value
                                    }))}
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Choose customer</option>
                                    {leads.map(lead => (
                                        <option key={lead._id} value={lead._id}>
                                            {lead.customerName} - {lead.phone}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-bold text-slate-700">
                                    Bank *
                                </label>
                                <select
                                    required
                                    value={form.bankName}
                                    onChange={e => handleBankChange(e.target.value)}
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Select bank</option>
                                    {banks.filter(bank => bank.isActive).map(bank => (
                                        <option key={bank._id} value={bank.bankName}>
                                            {bank.bankName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-bold text-slate-700">
                                    Loan Scheme
                                </label>
                                <select
                                    value={form.schemeName}
                                    onChange={e => setForm(prev => ({
                                        ...prev,
                                        schemeName: e.target.value
                                    }))}
                                    disabled={!selectedBank?.schemes?.length}
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                                >
                                    <option value="">Select scheme (optional)</option>
                                    {selectedBank?.schemes?.filter(scheme => scheme.isActive).map(scheme => (
                                        <option key={scheme._id} value={scheme.schemeName}>
                                            {scheme.schemeName} ({scheme.interestRate}%)
                                        </option>
                                    ))}
                                </select>
                                {form.bankName && !selectedBank?.schemes?.length && (
                                    <p className="text-xs text-slate-500 mt-1">
                                        No schemes available for this bank.
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-bold text-slate-700">
                                    Loan Amount (₹) *
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={form.loanAmount}
                                    onChange={e => setForm(prev => ({
                                        ...prev,
                                        loanAmount: e.target.value
                                    }))}
                                    placeholder="Enter loan amount"
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <button
                            disabled={saving}
                            className="w-full mt-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-50 transition"
                        >
                            {saving ? 'Creating...' : 'Create Application'}
                        </button>
                    </form>
                </div>
            )}
             <Footer />
        </div>
    )
}

export default Loans
