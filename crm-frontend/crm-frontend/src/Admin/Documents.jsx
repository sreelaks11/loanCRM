
import { useEffect, useState } from 'react'
import {
    FileText, Search, RefreshCw, CheckCircle,
    XCircle, Clock, User, Phone, ExternalLink
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getDocumentsAPI,
    verifyDocumentAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const Documents = () => {
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [remarks, setRemarks] = useState({})
    const [updating, setUpdating] = useState('')
    const [error, setError] = useState('')

    const fetchDocuments = async () => {
        try {
            setLoading(true)
            setError('')
            const response = await getDocumentsAPI()
            setDocuments(Array.isArray(response.data) ? response.data : [])
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load documents')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDocuments()
    }, [])

    const handleVerification = async (id, status) => {
        try {
            setUpdating(id)

            await verifyDocumentAPI(id, {
                status,
                remarks: remarks[id] || ''
            })

            await fetchDocuments()
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to update document')
        } finally {
            setUpdating('')
        }
    }

    const filteredDocuments = documents.filter(doc => {
        const customer = doc.lead?.customerName || ''
        const phone = doc.lead?.phone || ''
        const type = doc.documentType || ''
        const file = doc.fileName || ''

        const matchesSearch =
            customer.toLowerCase().includes(search.toLowerCase()) ||
            phone.includes(search) ||
            type.toLowerCase().includes(search.toLowerCase()) ||
            file.toLowerCase().includes(search.toLowerCase())

        const matchesStatus =
            statusFilter === 'All' || doc.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const counts = {
        total: documents.length,
        pending: documents.filter(d => d.status === 'Pending').length,
        verified: documents.filter(d => d.status === 'Verified').length,
        rejected: documents.filter(d => d.status === 'Rejected').length
    }

    const getFileUrl = (path) => {
        if (!path) return '#'

        const fileName = path.replace(/\\/g, '/').split('/').pop()
        return `http://localhost:5000/uploads/${encodeURIComponent(fileName)}`
    }

    const statusStyle = {
        Pending: 'bg-amber-50 text-amber-700',
        Verified: 'bg-emerald-50 text-emerald-700',
        Rejected: 'bg-red-50 text-red-700'
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Verification Center
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Documents
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Review customer documents and update verification status.
                        </p>
                    </div>

                    <button
                        onClick={fetchDocuments}
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 transition"
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>
                </div>

                {/* SUMMARY */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Documents', value: counts.total, color: 'blue', icon: FileText },
                        { label: 'Pending', value: counts.pending, color: 'amber', icon: Clock },
                        { label: 'Verified', value: counts.verified, color: 'emerald', icon: CheckCircle },
                        { label: 'Rejected', value: counts.rejected, color: 'red', icon: XCircle }
                    ].map((item, index) => {
                        const Icon = item.icon
                        return (
                            <div key={index} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition">
                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <p className="text-xs sm:text-sm font-semibold text-slate-500">
                                            {item.label}
                                        </p>
                                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-2">
                                            {item.value}
                                        </h2>
                                    </div>
                                    <div className={`p-3 rounded-xl bg-${item.color}-50 text-${item.color}-600`}>
                                        <Icon size={23} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* FILTERS */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col lg:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search customer, phone, document..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Verified">Verified</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                {/* DOCUMENT LIST */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <h2 className="text-lg font-extrabold text-slate-800">
                            Uploaded Documents
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {filteredDocuments.length} documents found
                        </p>
                    </div>

                    {loading ? (
                        <div className="py-16 text-center text-blue-600">
                            <RefreshCw className="animate-spin mx-auto mb-3" size={28} />
                            Loading documents...
                        </div>
                    ) : error ? (
                        <div className="py-16 text-center text-red-600">{error}</div>
                    ) : filteredDocuments.length === 0 ? (
                        <div className="py-16 text-center text-slate-500">
                            <FileText size={42} className="mx-auto mb-3 text-slate-300" />
                            No documents found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 p-5">
                            {filteredDocuments.map(doc => (
                                <div key={doc._id} className="rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-lg transition">

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                                                <FileText size={24} />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-extrabold text-slate-800 truncate">
                                                    {doc.documentType}
                                                </h3>
                                                <p className="text-xs text-slate-500 truncate mt-1">
                                                    {doc.fileName}
                                                </p>
                                            </div>
                                        </div>

                                        <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${statusStyle[doc.status] || 'bg-slate-100 text-slate-600'}`}>
                                            {doc.status}
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-3 text-sm text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <User size={17} className="text-blue-600" />
                                            <span>{doc.lead?.customerName || 'Unknown Customer'}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Phone size={17} className="text-blue-600" />
                                            <span>{doc.lead?.phone || 'No phone number'}</span>
                                        </div>

                                        <p className="text-xs text-slate-400">
                                            Uploaded by: {doc.uploadedBy?.name || 'Unknown'}
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            {new Date(doc.createdAt).toLocaleString('en-IN')}
                                        </p>
                                    </div>

                                    <a
                                        href={getFileUrl(doc.filePath)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-50 text-blue-700 font-bold hover:bg-blue-100 transition"
                                    >
                                        <ExternalLink size={17} />
                                        View Document
                                    </a>

                                    {doc.status === 'Pending' && (
                                        <div className="mt-4 space-y-3">
                                            <textarea
                                                rows="2"
                                                value={remarks[doc._id] || ''}
                                                onChange={e => setRemarks(prev => ({
                                                    ...prev,
                                                    [doc._id]: e.target.value
                                                }))}
                                                placeholder="Verification remarks (optional)"
                                                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                            />

                                            <div className="grid grid-cols-2 gap-3">
                                                <button
                                                    disabled={updating === doc._id}
                                                    onClick={() => handleVerification(doc._id, 'Verified')}
                                                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 disabled:opacity-50 transition"
                                                >
                                                    <CheckCircle size={17} />
                                                    Verify
                                                </button>

                                                <button
                                                    disabled={updating === doc._id}
                                                    onClick={() => handleVerification(doc._id, 'Rejected')}
                                                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 disabled:opacity-50 transition"
                                                >
                                                    <XCircle size={17} />
                                                    Reject
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {doc.remarks && (
                                        <div className="mt-4 p-3 rounded-xl bg-slate-50 text-sm text-slate-600">
                                            <strong>Remarks:</strong> {doc.remarks}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
             <Footer />
        </div>
    )
}

export default Documents
