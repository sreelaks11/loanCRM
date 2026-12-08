
import { useEffect, useState } from 'react'
import { getLoansAPI, updateLoanStatusAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'
import { Wallet, Search, IndianRupee, UserRound } from 'lucide-react'

const MobileLoans = () => {
    const [loans, setLoans] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [error, setError] = useState('')

    const fetchLoans = async () => {
        try {
            const response = await getLoansAPI()
            const data = response.data
            setLoans(Array.isArray(data) ? data : data.loans || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load loans')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLoans()
    }, [])

    const handleStatusChange = async (id, status) => {
        try {
            await updateLoanStatusAPI(id, { status })
            fetchLoans()
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update loan')
        }
    }

    const filteredLoans = loans.filter(loan => {
        const name = loan.lead?.name || loan.customerName || loan.name || ''
        const bank = loan.bankName || loan.bank?.bankName || ''
        return `${name} ${bank}`.toLowerCase().includes(search.toLowerCase())
    })

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-slate-800">Loan Tracking</h1>
                <p className="text-sm text-slate-500 mt-1 mb-5">
                    Track and update customer loan applications
                </p>

                <div className="bg-white rounded-xl flex items-center gap-2 px-4 py-3 shadow-sm mb-5">
                    <Search size={18} className="text-slate-400" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search customer or bank..."
                        className="w-full outline-none text-sm"
                    />
                </div>

                {error && (
                    <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">
                        {error}
                    </p>
                )}

                {loading ? (
                    <p className="text-center py-12 text-slate-500">Loading loans...</p>
                ) : filteredLoans.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center">
                        <Wallet className="mx-auto text-slate-400 mb-3" size={35} />
                        <p className="font-semibold text-slate-700">No loans found</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredLoans.map((loan, index) => {
                            const status = loan.status || 'Pending'
                            const customer = loan.lead?.name ||
                                loan.customerName || loan.name || 'Customer'
                            const bank = loan.bankName ||
                                loan.bank?.bankName || 'Bank not specified'
                            const amount = loan.loanAmount || loan.amount || 0

                            return (
                                <div key={loan._id || index}
                                    className="bg-white rounded-2xl p-5 shadow-sm">
                                    <div className="flex justify-between items-start gap-2">
                                        <div>
                                            <h2 className="font-bold text-slate-800">{customer}</h2>
                                            <p className="text-sm text-slate-500 mt-1">{bank}</p>
                                        </div>
                                        <span className={`text-xs px-3 py-1 rounded-full ${
                                            status === 'Approved'
                                                ? 'bg-green-100 text-green-700'
                                                : status === 'Rejected'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-orange-100 text-orange-700'
                                        }`}>
                                            {status}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 mt-4 text-slate-700">
                                        <IndianRupee size={17} />
                                        <span className="font-bold">
                                            {Number(amount).toLocaleString('en-IN')}
                                        </span>
                                    </div>

                                    <div className="mt-4">
                                        <label className="text-xs font-semibold text-slate-500">
                                            Update Loan Status
                                        </label>
                                        <select
                                            value={status}
                                            onChange={e => handleStatusChange(loan._id, e.target.value)}
                                            className="w-full mt-2 border border-slate-200 rounded-xl p-3 text-sm bg-white outline-none focus:border-blue-500"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Approved">Approved</option>
                                            <option value="Rejected">Rejected</option>
                                            <option value="Closed">Closed</option>
                                        </select>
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

export default MobileLoans
