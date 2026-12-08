
import { useEffect, useState } from 'react'
import {
    Wallet, Search, RefreshCw, Calendar,
    IndianRupee, Building2, FileText
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import { getMyLoansAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const MyLoans = () => {
    const [loans, setLoans] = useState([])
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchLoans = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await getMyLoansAPI()
            setLoans(res.data.loans || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load loans')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLoans()
    }, [])

    const filteredLoans = loans.filter(loan => {
        const term = search.toLowerCase()

        const matchesSearch =
            loan.lead?.customerName?.toLowerCase().includes(term) ||
            loan.bankName?.toLowerCase().includes(term) ||
            loan.schemeName?.toLowerCase().includes(term)

        return matchesSearch && (status === 'All' || loan.status === status)
    })

    const statusColors = {
        Applied: 'bg-blue-100 text-blue-700',
        Processing: 'bg-orange-100 text-orange-700',
        Approved: 'bg-green-100 text-green-700',
        Rejected: 'bg-red-100 text-red-700',
        Disbursed: 'bg-emerald-100 text-emerald-700',
        Closed: 'bg-slate-100 text-slate-700'
    }

    const totalAmount = loans.reduce(
        (sum, loan) => sum + Number(loan.loanAmount || 0), 0
    )

    return (
        <div className="min-h-screen bg-slate-50">
            <StaffHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                    <div>
                        <p className="text-blue-600 text-sm font-semibold">STAFF PORTAL</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">
                            My Loan Applications
                        </h1>
                        <p className="text-slate-500 mt-1">
                            Track loan applications for your assigned customers.
                        </p>
                    </div>

                    <button
                        onClick={fetchLoans}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition"
                    >
                        <RefreshCw size={17} /> Refresh
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Total Applications</p>
                                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                    {loans.length}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                <FileText size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Approved Loans</p>
                                <h2 className="text-3xl font-bold text-green-600 mt-2">
                                    {loans.filter(l => l.status === 'Approved').length}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                                <Wallet size={23} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">Total Loan Amount</p>
                                <h2 className="text-2xl font-bold text-indigo-600 mt-2">
                                    ₹{totalAmount.toLocaleString('en-IN')}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                <IndianRupee size={23} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-6">
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 text-slate-400" size={19} />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search customer, bank or scheme..."
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                            className="md:w-56 p-3 border border-slate-200 rounded-xl bg-white outline-none focus:border-blue-500"
                        >
                            {['All', 'Applied', 'Processing', 'Approved', 'Rejected', 'Disbursed', 'Closed'].map(s => (
                                <option key={s}>{s}</option>
                            ))}
                        </select>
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
                        <p className="text-slate-500 mt-3">Loading loan applications...</p>
                    </div>
                ) : filteredLoans.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
                        <Wallet size={42} className="mx-auto text-slate-300 mb-3" />
                        <h3 className="font-bold text-slate-700">No loan applications found</h3>
                        <p className="text-sm text-slate-500 mt-1">
                            Loan applications for your assigned customers will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {filteredLoans.map(loan => (
                            <div
                                key={loan._id}
                                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md hover:border-blue-200 transition"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <Wallet size={23} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800">
                                                {loan.lead?.customerName || 'Customer'}
                                            </h3>
                                            <p className="text-sm text-slate-500">
                                                {loan.lead?.phone || 'No phone'}
                                            </p>
                                        </div>
                                    </div>

                                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${statusColors[loan.status] || 'bg-slate-100 text-slate-600'}`}>
                                        {loan.status}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-100">
                                    <div>
                                        <p className="text-xs text-slate-400 mb-1">Bank</p>
                                        <p className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Building2 size={15} className="text-blue-500" />
                                            {loan.bankName}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-400 mb-1">Scheme</p>
                                        <p className="text-sm font-semibold text-slate-700">
                                            {loan.schemeName || 'Not specified'}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-400 mb-1">Loan Amount</p>
                                        <p className="text-lg font-bold text-blue-600">
                                            ₹{Number(loan.loanAmount || 0).toLocaleString('en-IN')}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-400 mb-1">Created Date</p>
                                        <p className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                            <Calendar size={15} className="text-slate-400" />
                                            {loan.createdAt
                                                ? new Date(loan.createdAt).toLocaleDateString()
                                                : '-'}
                                        </p>
                                    </div>
                                </div>

                                {loan.remarks && (
                                    <div className="mt-4 p-3 bg-slate-50 rounded-xl">
                                        <p className="text-xs text-slate-400 mb-1">Remarks</p>
                                        <p className="text-sm text-slate-600">{loan.remarks}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    )
}

export default MyLoans
