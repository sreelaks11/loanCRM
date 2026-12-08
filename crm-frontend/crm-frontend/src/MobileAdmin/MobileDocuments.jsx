
import { useEffect, useState } from 'react'
import { getDocumentsAPI, verifyDocumentAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'
import { FileText, CheckCircle, Clock, ExternalLink } from 'lucide-react'

const MobileDocuments = () => {
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchDocuments = async () => {
        try {
            const response = await getDocumentsAPI()
            const data = response.data
            setDocuments(Array.isArray(data) ? data : data.documents || [])
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load documents')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDocuments()
    }, [])

    const handleVerify = async (id, status) => {
        try {
            await verifyDocumentAPI(id, { status })
            fetchDocuments()
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed')
        }
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-slate-800">Documents</h1>
                <p className="text-sm text-slate-500 mt-1 mb-6">
                    Review and verify customer documents
                </p>

                {error && (
                    <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">
                        {error}
                    </p>
                )}

                {loading ? (
                    <p className="text-center py-12 text-slate-500">Loading documents...</p>
                ) : documents.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center">
                        <FileText size={35} className="mx-auto text-slate-400 mb-3" />
                        <p className="font-semibold text-slate-700">No documents found</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {documents.map((doc, index) => {
                            const status = doc.status || (doc.isVerified ? 'Verified' : 'Pending')
                            const customer = doc.lead?.name || doc.customerName || 'Customer'
                            const fileUrl = doc.fileUrl || doc.documentUrl || doc.file

                            return (
                                <div key={doc._id || index}
                                    className="bg-white rounded-2xl p-4 shadow-sm">
                                    <div className="flex items-start gap-3">
                                        <div className="bg-blue-50 p-3 rounded-xl">
                                            <FileText className="text-blue-600" />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h2 className="font-semibold text-slate-800">
                                                {doc.documentType || doc.type || 'Document'}
                                            </h2>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {customer}
                                            </p>
                                            <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full ${
                                                status === 'Verified'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-orange-100 text-orange-700'
                                            }`}>
                                                {status}
                                            </span>
                                        </div>
                                    </div>

                                    {fileUrl && (
                                        <a href={fileUrl.startsWith('http')
                                            ? fileUrl
                                            : `http://localhost:5000/${fileUrl.replace(/^\/+/, '')}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-blue-600 text-sm mt-4">
                                            <ExternalLink size={15} />
                                            View Document
                                        </a>
                                    )}

                                    {status !== 'Verified' && (
                                        <button
                                            onClick={() => handleVerify(doc._id, 'Verified')}
                                            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-semibold">
                                            <CheckCircle size={16} className="inline mr-2" />
                                            Verify Document
                                        </button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
            </main>
        </div>
    )
}

export default MobileDocuments
