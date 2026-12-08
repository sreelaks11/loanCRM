
import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
    ArrowLeft, Phone, Mail, MapPin, IndianRupee,
    Calendar, Save, RefreshCw, User, FileText
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import {
    getMyLeadsAPI,
    updateLeadStatusAPI,
    recordCallAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const LeadDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [lead, setLead] = useState(null)
    const [callStatus, setCallStatus] = useState('Connected')
    const [leadStatus, setLeadStatus] = useState('')
    const [remarks, setRemarks] = useState('')
    const [followUpDate, setFollowUpDate] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const fetchLead = async () => {
        try {
            setLoading(true)
            const res = await getMyLeadsAPI()
            const data = Array.isArray(res.data) ? res.data : res.data.leads || []
            const found = data.find(item => item._id === id)

            if (!found) {
                setError('Lead not found or not assigned to you.')
                return
            }

            setLead(found)
            setLeadStatus(found.status)
            setRemarks(found.remarks || '')
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load lead')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLead()
    }, [id])

    const handleRecordCall = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        setMessage('')

        try {
            await recordCallAPI({
                leadId: id,
                callStatus,
                remarks,
                followUpDate: callStatus === 'Follow Up' ? followUpDate : null
            })

            setMessage('Call recorded successfully!')
            await fetchLead()
        } catch (err) {
            setError(err.response?.data?.message || 'Call recording failed')
        } finally {
            setSaving(false)
        }
    }

    const handleUpdateStatus = async () => {
        setSaving(true)
        setError('')
        setMessage('')

        try {
            await updateLeadStatusAPI(id, {
                status: leadStatus,
                remarks
            })

            setMessage('Lead status updated successfully!')
            await fetchLead()
        } catch (err) {
            setError(err.response?.data?.message || 'Status update failed')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <RefreshCw className="animate-spin text-blue-600" size={32} />
            </div>
        )
    }

    if (!lead) {
        return (
            <div className="min-h-screen bg-slate-50">
                <StaffHeader />
                <div className="max-w-xl mx-auto p-8 text-center">
                    <p className="text-red-600">{error || 'Lead not found'}</p>
                    <Link to="/staff/leads" className="text-blue-600 mt-4 inline-block">
                        Back to Leads
                    </Link>
                </div>
            </div>
        )
    }

    const inputStyle = 'w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

    return (
        <div className="min-h-screen bg-slate-50">
            <StaffHeader />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <Link to="/staff/leads" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6">
                    <ArrowLeft size={18} /> Back to My Leads
                </Link>

                <div className="mb-7">
                    <p className="text-sm text-blue-600 font-semibold">CUSTOMER DETAILS</p>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">
                        {lead.customerName}
                    </h1>
                    <p className="text-slate-500 mt-1">Manage customer communication and loan progress.</p>
                </div>

                {message && <div className="p-4 mb-5 rounded-xl bg-green-50 text-green-700">{message}</div>}
                {error && <div className="p-4 mb-5 rounded-xl bg-red-50 text-red-600">{error}</div>}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Customer Information */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                                <User size={22} />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">Customer Information</h2>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <p className="text-xs text-slate-400 mb-1">Full Name</p>
                                <p className="font-semibold text-slate-800">{lead.customerName}</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone className="text-blue-500" size={18} />
                                <div>
                                    <p className="text-xs text-slate-400">Phone</p>
                                    <a href={`tel:${lead.phone}`} className="font-medium text-slate-800">{lead.phone}</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail className="text-blue-500" size={18} />
                                <div>
                                    <p className="text-xs text-slate-400">Email</p>
                                    <p className="font-medium text-slate-800">{lead.email || 'Not provided'}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <MapPin className="text-blue-500" size={18} />
                                <div>
                                    <p className="text-xs text-slate-400">Address</p>
                                    <p className="font-medium text-slate-800">{lead.address || 'Not provided'}</p>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-400">Loan Type</p>
                                    <p className="font-semibold text-slate-800 mt-1">{lead.loanType}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Loan Amount</p>
                                    <p className="font-semibold text-slate-800 mt-1 flex items-center">
                                        <IndianRupee size={15} />
                                        {Number(lead.loanAmount).toLocaleString('en-IN')}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-slate-400 mb-2">Current Status</p>
                                <span className="inline-block px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">
                                    {lead.status}
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Update Lead Status */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                                <FileText size={22} />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">Update Lead</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Lead Status</label>
                                <select
                                    value={leadStatus}
                                    onChange={e => setLeadStatus(e.target.value)}
                                    className={inputStyle}
                                >
                                    {[
                                        'Interested', 'Not Interested', 'Follow Up',
                                        'Documents Pending', 'Documents Verified',
                                        'Applied', 'Approved', 'Rejected', 'Disbursed'
                                    ].map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Remarks</label>
                                <textarea
                                    rows="4"
                                    value={remarks}
                                    onChange={e => setRemarks(e.target.value)}
                                    placeholder="Enter customer discussion details..."
                                    className={inputStyle}
                                />
                            </div>

                            <button
                                onClick={handleUpdateStatus}
                                disabled={saving}
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                            >
                                <Save size={18} />
                                Update Lead Status
                            </button>
                        </div>
                    </section>

                    {/* Record Call */}
                    <section className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                                <Phone size={22} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-800">Record Customer Call</h2>
                                <p className="text-sm text-slate-500">Save your latest customer interaction.</p>
                            </div>
                        </div>

                        <form onSubmit={handleRecordCall} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Call Result</label>
                                    <select
                                        value={callStatus}
                                        onChange={e => setCallStatus(e.target.value)}
                                        className={inputStyle}
                                    >
                                        {['Connected', 'Not Connected', 'Interested', 'Not Interested', 'Follow Up'].map(s => (
                                            <option key={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>

                                {callStatus === 'Follow Up' && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Follow-up Date</label>
                                        <input
                                            type="date"
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                            value={followUpDate}
                                            onChange={e => setFollowUpDate(e.target.value)}
                                            className={inputStyle}
                                        />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Call Remarks</label>
                                <textarea
                                    rows="3"
                                    value={remarks}
                                    onChange={e => setRemarks(e.target.value)}
                                    placeholder="What did the customer say?"
                                    className={inputStyle}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center justify-center gap-2 px-7 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 transition"
                            >
                                <Save size={18} />
                                {saving ? 'Saving...' : 'Record Call'}
                            </button>
                        </form>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default LeadDetails
