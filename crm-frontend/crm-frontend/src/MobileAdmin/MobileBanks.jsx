
import { useEffect, useState } from 'react'
import { getBanksAPI, createBankAPI, addLoanSchemeAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'
import { Building2, Plus, X } from 'lucide-react'

const MobileBanks = () => {
    const [banks, setBanks] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [showScheme, setShowScheme] = useState(null)
    const [bankName, setBankName] = useState('')
    const [schemeName, setSchemeName] = useState('')
    const [interestRate, setInterestRate] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const fetchBanks = async () => {
        try {
            const response = await getBanksAPI()
            const data = response.data
            setBanks(Array.isArray(data) ? data : data.banks || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load banks')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBanks()
    }, [])

    const handleCreateBank = async (e) => {
        e.preventDefault()
        try {
            await createBankAPI({ bankName })
            setBankName('')
            setShowForm(false)
            setSuccess('Bank added successfully')
            setError('')
            fetchBanks()
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add bank')
        }
    }

    const handleAddScheme = async (e) => {
        e.preventDefault()
        try {
            await addLoanSchemeAPI(showScheme, {
                schemeName,
                interestRate: Number(interestRate)
            })
            setShowScheme(null)
            setSchemeName('')
            setInterestRate('')
            setSuccess('Scheme added successfully')
            setError('')
            fetchBanks()
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add scheme')
        }
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">
                <div className="flex justify-between items-center gap-3 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Banks</h1>
                        <p className="text-sm text-slate-500 mt-1">Manage banks and loan schemes</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700">
                        {showForm ? <X size={20} /> : <Plus size={20} />}
                    </button>
                </div>

                {error && <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">{error}</p>}
                {success && <p className="bg-green-50 text-green-700 p-3 rounded-xl text-sm mb-4">{success}</p>}

                {showForm && (
                    <form onSubmit={handleCreateBank} className="bg-white rounded-2xl p-4 shadow-sm mb-5">
                        <h2 className="font-bold mb-3">Add New Bank</h2>
                        <input
                            value={bankName}
                            onChange={e => setBankName(e.target.value)}
                            placeholder="Bank name"
                            required
                            className="w-full border border-slate-200 rounded-xl p-3 text-sm mb-3 outline-none focus:border-blue-500"
                        />
                        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold">
                            Save Bank
                        </button>
                    </form>
                )}

                {loading ? (
                    <p className="text-center py-12 text-slate-500">Loading banks...</p>
                ) : banks.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center">
                        <Building2 className="mx-auto text-slate-400 mb-3" size={35} />
                        <p className="font-semibold text-slate-700">No banks found</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {banks.map((bank, index) => (
                            <div key={bank._id || index} className="bg-white rounded-2xl p-5 shadow-sm">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-blue-100 p-3 rounded-xl">
                                        <Building2 className="text-blue-600" />
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-slate-800">
                                            {bank.bankName || bank.name}
                                        </h2>
                                        <p className="text-xs text-slate-500">
                                            {bank.isActive === false ? 'Inactive' : 'Active'}
                                        </p>
                                    </div>
                                </div>

                                <h3 className="text-sm font-semibold text-slate-700 mb-2">
                                    Loan Schemes
                                </h3>

                                {bank.schemes?.length ? (
                                    <div className="space-y-2 mb-4">
                                        {bank.schemes.map((scheme, i) => (
                                            <div key={scheme._id || i}
                                                className="bg-slate-50 rounded-xl p-3 text-sm">
                                                <p className="font-medium text-slate-700">
                                                    {scheme.schemeName || scheme.name}
                                                </p>
                                                {scheme.interestRate !== undefined && (
                                                    <p className="text-xs text-slate-500 mt-1">
                                                        Interest: {scheme.interestRate}%
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-slate-400 mb-4">No schemes added</p>
                                )}

                                <button
                                    onClick={() => setShowScheme(
                                        showScheme === bank._id ? null : bank._id
                                    )}
                                    className="w-full border border-blue-200 text-blue-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-50">
                                    Add Loan Scheme
                                </button>

                                {showScheme === bank._id && (
                                    <form onSubmit={handleAddScheme} className="mt-3 space-y-2">
                                        <input
                                            value={schemeName}
                                            onChange={e => setSchemeName(e.target.value)}
                                            placeholder="Scheme name"
                                            required
                                            className="w-full border rounded-xl p-3 text-sm"
                                        />
                                        <input
                                            type="number"
                                            value={interestRate}
                                            onChange={e => setInterestRate(e.target.value)}
                                            placeholder="Interest rate (%)"
                                            min="0"
                                            step="0.01"
                                            required
                                            className="w-full border rounded-xl p-3 text-sm"
                                        />
                                        <button className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-semibold">
                                            Save Scheme
                                        </button>
                                    </form>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

export default MobileBanks
