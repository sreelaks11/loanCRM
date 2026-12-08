
import { useEffect, useState } from 'react'
import {
    Landmark, Plus, RefreshCw, Search, Percent,
    ChevronDown, ChevronUp, Power, Layers, X
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getBanksAPI,
    createBankAPI,
    addLoanSchemeAPI,
    toggleBankStatusAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const Banks = () => {
    const [banks, setBanks] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [showBankForm, setShowBankForm] = useState(false)
    const [selectedBank, setSelectedBank] = useState(null)
    const [expandedBank, setExpandedBank] = useState(null)
    const [saving, setSaving] = useState(false)

    const [bankName, setBankName] = useState('')
    const [schemeName, setSchemeName] = useState('')
    const [interestRate, setInterestRate] = useState('')
    const [description, setDescription] = useState('')

    const fetchBanks = async () => {
        try {
            setLoading(true)
            const response = await getBanksAPI()
            setBanks(Array.isArray(response.data) ? response.data : [])
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to load banks')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBanks()
    }, [])

    const handleCreateBank = async (e) => {
        e.preventDefault()

        if (!bankName.trim()) {
            alert('Please enter bank name')
            return
        }

        try {
            setSaving(true)
            await createBankAPI({ bankName: bankName.trim() })
            setBankName('')
            setShowBankForm(false)
            await fetchBanks()
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to create bank')
        } finally {
            setSaving(false)
        }
    }

    const handleAddScheme = async (e) => {
        e.preventDefault()

        if (!schemeName.trim()) {
            alert('Please enter scheme name')
            return
        }

        const rate = Number(interestRate || 0)

        if (rate < 0 || rate > 100) {
            alert('Interest rate must be between 0 and 100')
            return
        }

        try {
            setSaving(true)

            await addLoanSchemeAPI(selectedBank._id, {
                schemeName: schemeName.trim(),
                interestRate: rate,
                description: description.trim()
            })

            setSchemeName('')
            setInterestRate('')
            setDescription('')
            setSelectedBank(null)
            await fetchBanks()
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to add scheme')
        } finally {
            setSaving(false)
        }
    }

    const handleToggleStatus = async (id) => {
        if (!window.confirm('Are you sure you want to change this bank status?')) {
            return
        }

        try {
            await toggleBankStatusAPI(id)
            await fetchBanks()
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to update bank')
        }
    }

    const filteredBanks = banks.filter(bank =>
        bank.bankName.toLowerCase().includes(search.toLowerCase())
    )

    const activeCount = banks.filter(bank => bank.isActive).length
    const totalSchemes = banks.reduce(
        (total, bank) => total + (bank.schemes?.length || 0), 0
    )

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Financial Management
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Banks & Schemes
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Manage partner banks and their loan schemes.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={fetchBanks}
                            className="p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
                            title="Refresh"
                        >
                            <RefreshCw size={19} />
                        </button>

                        <button
                            onClick={() => setShowBankForm(true)}
                            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition"
                        >
                            <Plus size={19} />
                            Add Bank
                        </button>
                    </div>
                </div>

                {/* SUMMARY */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {[
                        { label: 'Total Banks', value: banks.length, icon: Landmark },
                        { label: 'Active Banks', value: activeCount, icon: Power },
                        { label: 'Total Schemes', value: totalSchemes, icon: Layers }
                    ].map((item, index) => {
                        const Icon = item.icon
                        return (
                            <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-500">{item.label}</p>
                                        <h2 className="text-3xl font-extrabold text-slate-800 mt-2">{item.value}</h2>
                                    </div>
                                    <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                                        <Icon size={25} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* SEARCH */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 mb-6">
                    <div className="relative">
                        <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search bank name..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* BANK LIST */}
                {loading ? (
                    <div className="py-16 text-center text-blue-600">
                        <RefreshCw className="animate-spin mx-auto mb-3" size={28} />
                        Loading banks...
                    </div>
                ) : filteredBanks.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-200 py-16 text-center text-slate-500">
                        <Landmark size={42} className="mx-auto mb-3 text-slate-300" />
                        No banks found.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {filteredBanks.map(bank => (
                            <div key={bank._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition">
                                <div className="p-5 sm:p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="p-3 rounded-xl bg-blue-50 text-blue-700">
                                                <Landmark size={27} />
                                            </div>
                                            <div className="min-w-0">
                                                <h2 className="text-lg sm:text-xl font-extrabold text-slate-800">
                                                    {bank.bankName}
                                                </h2>
                                                <p className="text-sm text-slate-500 mt-1">
                                                    {bank.schemes?.length || 0} loan schemes
                                                </p>
                                            </div>
                                        </div>

                                        <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${
                                            bank.isActive
                                                ? 'bg-emerald-50 text-emerald-700'
                                                : 'bg-red-50 text-red-700'
                                        }`}>
                                            {bank.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2 mt-6">
                                        <button
                                            onClick={() => setSelectedBank(bank)}
                                            disabled={!bank.isActive}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-40 transition"
                                        >
                                            <Plus size={17} />
                                            Add Scheme
                                        </button>

                                        <button
                                            onClick={() => setExpandedBank(
                                                expandedBank === bank._id ? null : bank._id
                                            )}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition"
                                        >
                                            {expandedBank === bank._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                            {expandedBank === bank._id ? 'Hide Schemes' : 'View Schemes'}
                                        </button>

                                        <button
                                            onClick={() => handleToggleStatus(bank._id)}
                                            className={`px-4 py-3 rounded-xl font-bold transition ${
                                                bank.isActive
                                                    ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                            }`}
                                        >
                                            <Power size={18} />
                                        </button>
                                    </div>
                                </div>

                                {expandedBank === bank._id && (
                                    <div className="bg-slate-50 border-t border-slate-200 p-5">
                                        <h3 className="font-extrabold text-slate-700 mb-4">
                                            Loan Schemes
                                        </h3>

                                        {!bank.schemes?.length ? (
                                            <p className="text-sm text-slate-500">
                                                No schemes added yet.
                                            </p>
                                        ) : (
                                            <div className="space-y-3">
                                                {bank.schemes.map(scheme => (
                                                    <div key={scheme._id} className="bg-white rounded-xl border border-slate-200 p-4">
                                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                                            <h4 className="font-bold text-slate-800">
                                                                {scheme.schemeName}
                                                            </h4>
                                                            <span className="flex items-center gap-1 text-sm font-extrabold text-blue-700">
                                                                <Percent size={15} />
                                                                {scheme.interestRate}%
                                                            </span>
                                                        </div>
                                                        {scheme.description && (
                                                            <p className="text-sm text-slate-500 mt-2">
                                                                {scheme.description}
                                                            </p>
                                                        )}
                                                        <span className={`inline-block mt-3 text-xs font-bold px-2.5 py-1 rounded-full ${
                                                            scheme.isActive
                                                                ? 'bg-emerald-50 text-emerald-700'
                                                                : 'bg-slate-100 text-slate-500'
                                                        }`}>
                                                            {scheme.isActive ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* ADD BANK MODAL */}
            {showBankForm && (
                <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4">
                    <form onSubmit={handleCreateBank} className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-extrabold text-slate-800">Add New Bank</h2>
                            <button type="button" onClick={() => setShowBankForm(false)} className="p-2 rounded-lg hover:bg-slate-100">
                                <X size={20} />
                            </button>
                        </div>

                        <label className="text-sm font-bold text-slate-700">Bank Name</label>
                        <input
                            value={bankName}
                            onChange={e => setBankName(e.target.value)}
                            placeholder="Enter bank name"
                            required
                            className="w-full mt-2 mb-5 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <button disabled={saving} className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-50">
                            {saving ? 'Saving...' : 'Create Bank'}
                        </button>
                    </form>
                </div>
            )}

            {/* ADD SCHEME MODAL */}
            {selectedBank && (
                <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4 overflow-y-auto">
                    <form onSubmit={handleAddScheme} className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl my-auto">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-xl font-extrabold text-slate-800">Add Loan Scheme</h2>
                            <button type="button" onClick={() => setSelectedBank(null)} className="p-2 rounded-lg hover:bg-slate-100">
                                <X size={20} />
                            </button>
                        </div>

                        <p className="text-sm text-blue-600 font-semibold mb-6">
                            {selectedBank.bankName}
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-bold text-slate-700">Scheme Name</label>
                                <input
                                    value={schemeName}
                                    onChange={e => setSchemeName(e.target.value)}
                                    required
                                    placeholder="Example: Personal Loan"
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-bold text-slate-700">Interest Rate (%)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    value={interestRate}
                                    onChange={e => setInterestRate(e.target.value)}
                                    placeholder="Example: 10.5"
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-bold text-slate-700">Description</label>
                                <textarea
                                    rows="3"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    placeholder="Enter scheme details..."
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                />
                            </div>
                        </div>

                        <button disabled={saving} className="w-full mt-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-50">
                            {saving ? 'Saving...' : 'Add Scheme'}
                        </button>
                    </form>
                </div>
            )}
             <Footer />
        </div>
    )
}

export default Banks
