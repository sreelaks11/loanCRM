
import { useEffect, useState } from 'react'
import {
    Upload, FileText, RefreshCw, Search,
    CheckCircle, Clock, XCircle
} from 'lucide-react'
import StaffHeader from '../Components/StaffHeader'
import {
    getMyLeadsAPI,
    uploadDocumentAPI,
    getDocumentsAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const UploadDocuments = () => {
    const [leads, setLeads] = useState([])
    const [documents, setDocuments] = useState([])
    const [leadId, setLeadId] = useState('')
    const [documentType, setDocumentType] = useState('Aadhaar')
    const [file, setFile] = useState(null)
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [uploading, setUploading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const fetchData = async () => {
        try {
            setLoading(true)
            setError('')

            const [leadRes, documentRes] = await Promise.all([
                getMyLeadsAPI(),
                getDocumentsAPI()
            ])

            setLeads(Array.isArray(leadRes.data)
                ? leadRes.data
                : leadRes.data.leads || [])

            setDocuments(Array.isArray(documentRes.data)
                ? documentRes.data
                : documentRes.data.documents || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load documents')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleUpload = async (e) => {
        e.preventDefault()
        setMessage('')
        setError('')

        if (!leadId || !file) {
            setError('Please select a customer and document file.')
            return
        }

        try {
            setUploading(true)

            const formData = new FormData()
            formData.append('leadId', leadId)
            formData.append('documentType', documentType)
            formData.append('document', file)

            await uploadDocumentAPI(formData)

            setMessage('Document uploaded successfully!')
            setFile(null)
            e.target.reset()
            await fetchData()
        } catch (err) {
            setError(err.response?.data?.message || 'Document upload failed')
        } finally {
            setUploading(false)
        }
    }

    const filteredDocuments = documents.filter(doc =>
        doc.lead?.customerName?.toLowerCase().includes(search.toLowerCase()) ||
        doc.documentType?.toLowerCase().includes(search.toLowerCase())
    )

    const statusStyle = {
        Pending: 'bg-orange-100 text-orange-700',
        Verified: 'bg-green-100 text-green-700',
        Rejected: 'bg-red-100 text-red-700'
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <StaffHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                    <div>
                        <p className="text-blue-600 text-sm font-semibold">STAFF PORTAL</p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">
                            Document Collection
                        </h1>
                        <p className="text-slate-500 mt-1">Upload customer documents and track verification.</p>
                    </div>

                    <button onClick={fetchData} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition">
                        <RefreshCw size={17} /> Refresh
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {[
                        { label: 'Total Documents', value: documents.length, icon: FileText, color: 'text-blue-600 bg-blue-100' },
                        { label: 'Pending', value: documents.filter(d => d.status === 'Pending').length, icon: Clock, color: 'text-orange-600 bg-orange-100' },
                        { label: 'Verified', value: documents.filter(d => d.status === 'Verified').length, icon: CheckCircle, color: 'text-green-600 bg-green-100' }
                    ].map(item => (
                        <div key={item.label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">{item.label}</p>
                                <h2 className="text-3xl font-bold text-slate-800 mt-2">{item.value}</h2>
                            </div>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                                <item.icon size={23} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6 mb-6">
                    <h2 className="text-lg font-bold text-slate-800 mb-5">Upload New Document</h2>

                    {message && <p className="mb-4 p-3 rounded-xl bg-green-50 text-green-700 text-sm">{message}</p>}
                    {error && <p className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">{error}</p>}

                    <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Select Customer</label>
                            <select
                                value={leadId}
                                onChange={e => setLeadId(e.target.value)}
                                required
                                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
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
                            <label className="block text-sm font-medium text-slate-700 mb-2">Document Type</label>
                            <select
                                value={documentType}
                                onChange={e => setDocumentType(e.target.value)}
                                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                            >
                                {['Aadhaar', 'PAN Card', 'Bank Statement', 'Salary Slip', 'Address Proof', 'Photo', 'Other'].map(type => (
                                    <option key={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-2">Choose File</label>
                            <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={e => setFile(e.target.files[0])}
                                required
                                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50"
                            />
                            <p className="text-xs text-slate-400 mt-2">Accepted formats: PDF, JPG, JPEG, PNG.</p>
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                disabled={uploading}
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60 transition shadow-lg shadow-blue-200"
                            >
                                <Upload size={18} />
                                {uploading ? 'Uploading...' : 'Upload Document'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <h2 className="font-bold text-slate-800">Uploaded Documents</h2>
                        <div className="relative mt-4">
                            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search customer or document type..."
                                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <RefreshCw className="animate-spin mx-auto text-blue-600" size={28} />
                            <p className="text-slate-500 mt-3">Loading documents...</p>
                        </div>
                    ) : filteredDocuments.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText size={38} className="mx-auto text-slate-300 mb-3" />
                            <p className="font-semibold text-slate-700">No documents found</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {filteredDocuments.map(doc => (
                                <div key={doc._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition">
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <FileText size={21} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-slate-800">{doc.documentType}</h3>
                                            <p className="text-sm text-slate-500">{doc.lead?.customerName || 'Customer'}</p>
                                            <p className="text-xs text-slate-400 mt-1">{doc.fileName}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyle[doc.status] || statusStyle.Pending}`}>
                                            {doc.status || 'Pending'}
                                        </span>
                                        {doc.fileName && (
                                            <a
                                                href={`http://localhost:5000/uploads/${doc.fileName}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                                            >
                                                View file
                                            </a>
                                        )}
                                    </div>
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

export default UploadDocuments
