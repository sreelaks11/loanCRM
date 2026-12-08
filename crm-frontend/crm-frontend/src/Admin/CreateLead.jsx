
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
    User, Phone, Mail, MapPin, Wallet,
    FileText, ArrowLeft, PlusCircle, CheckCircle,
    AlertCircle, Loader2
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import { createLeadAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const CreateLead = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        customerName: '',
        phone: '',
        email: '',
        address: '',
        loanType: '',
        loanAmount: '',
        remarks: ''
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            setError('Enter a valid 10-digit phone number')
            return
        }

        if (Number(formData.loanAmount) <= 0) {
            setError('Loan amount must be greater than zero')
            return
        }

        try {
            setLoading(true)

            await createLeadAPI({
                ...formData,
                loanAmount: Number(formData.loanAmount)
            })

            setSuccess('Lead created successfully!')

            setTimeout(() => {
                navigate('/admin/leads')
            }, 1000)

        } catch (err) {
            setError(err.response?.data?.message || 'Unable to create lead')
        } finally {
            setLoading(false)
        }
    }

    const inputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition text-slate-700 placeholder:text-slate-400"
    const labelClass = "block text-sm font-bold text-slate-700 mb-2"

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

                <Link
                    to="/admin/leads"
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-indigo-700 transition mb-6"
                >
                    <ArrowLeft size={18} /> Back to Leads
                </Link>

                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 rounded-3xl p-7 sm:p-10 text-white shadow-xl shadow-blue-200 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-4 rounded-2xl bg-white/15">
                            <PlusCircle size={32} />
                        </div>
                        <div>
                            <p className="text-blue-100 text-sm font-semibold uppercase tracking-widest">
                                Lead Management
                            </p>
                            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
                                Create New Lead
                            </h1>
                            <p className="text-blue-100 mt-2 text-sm sm:text-base">
                                Add customer details and loan requirements.
                            </p>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
                >
                    <div className="p-6 sm:p-8 border-b border-slate-100">
                        <h2 className="text-xl font-extrabold text-slate-800">
                            Customer Information
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Fields marked with * are required.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">

                            <div>
                                <label className={labelClass}>Customer Name *</label>
                                <div className="relative">
                                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleChange}
                                        placeholder="Enter customer name"
                                        className={inputClass}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>Phone Number *</label>
                                <div className="relative">
                                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="10-digit mobile number"
                                        maxLength={10}
                                        inputMode="numeric"
                                        className={inputClass}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="customer@example.com"
                                        className={inputClass}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>Address</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Enter customer address"
                                        className={inputClass}
                                    />
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="p-6 sm:p-8">
                        <h2 className="text-xl font-extrabold text-slate-800">
                            Loan Requirements
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Select the loan type and required amount.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">

                            <div>
                                <label className={labelClass}>Loan Type *</label>
                                <div className="relative">
                                    <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <select
                                        name="loanType"
                                        value={formData.loanType}
                                        onChange={handleChange}
                                        className={inputClass}
                                        required
                                    >
                                        <option value="">Select loan type</option>
                                        <option>Personal Loan</option>
                                        <option>Home Loan</option>
                                        <option>Vehicle Loan</option>
                                        <option>Business Loan</option>
                                        <option>Education Loan</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>Loan Amount (₹) *</label>
                                <div className="relative">
                                    <Wallet className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        type="number"
                                        name="loanAmount"
                                        value={formData.loanAmount}
                                        onChange={handleChange}
                                        placeholder="Enter loan amount"
                                        min="1"
                                        className={inputClass}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClass}>Initial Remarks</label>
                                <textarea
                                    name="remarks"
                                    value={formData.remarks}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Add any additional information about the customer..."
                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none"
                                />
                            </div>

                        </div>

                        {error && (
                            <div className="mt-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-200 flex items-center gap-2">
                                <AlertCircle size={19} /> {error}
                            </div>
                        )}

                        {success && (
                            <div className="mt-6 p-4 rounded-xl bg-green-50 text-green-700 border border-green-200 flex items-center gap-2">
                                <CheckCircle size={19} /> {success}
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8">
                            <button
                                type="button"
                                onClick={() => navigate('/admin/leads')}
                                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-100 transition"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 transition disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <><Loader2 className="animate-spin" size={19} /> Creating...</>
                                ) : (
                                    <><PlusCircle size={19} /> Create Lead</>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </main>
             <Footer />
        </div>
    )
}

export default CreateLead
