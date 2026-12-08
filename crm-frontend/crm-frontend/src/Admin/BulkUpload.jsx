
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Upload, FileSpreadsheet, Download, CheckCircle,
    AlertCircle, ArrowLeft, Loader2, RefreshCw
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import { bulkUploadLeadsAPI } from '../Service/apiServices'
import Footer from '../Components/Footer'

const BulkUpload = () => {
    const [file, setFile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState('')

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0]
        setResult(null)
        setError('')

        if (!selectedFile) return

        if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
            setError('Please select a CSV file only.')
            setFile(null)
            e.target.value = ''
            return
        }

        setFile(selectedFile)
    }

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a CSV file first.')
            return
        }

        const formData = new FormData()
        formData.append('file', file)

        try {
            setLoading(true)
            setError('')
            setResult(null)

            const response = await bulkUploadLeadsAPI(formData)
            setResult(response.data)
            setFile(null)

            const input = document.getElementById('csvFile')
            if (input) input.value = ''
        } catch (err) {
            setError(err.response?.data?.message || 'CSV upload failed.')
        } finally {
            setLoading(false)
        }
    }

    const downloadSample = () => {
        const csvContent = [
            'customerName,phone,email,address,loanType,loanAmount',
            'Arun Kumar,9876543210,arun@gmail.com,Thrissur,Personal Loan,200000',
            'Meera Nair,9876543211,meera@gmail.com,Kochi,Home Loan,2500000',
            'Rahul Das,9876543212,rahul@gmail.com,Palakkad,Vehicle Loan,500000'
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'sample-leads.csv'
        link.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

                <Link
                    to="/admin/leads"
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-indigo-700 mb-6 transition"
                >
                    <ArrowLeft size={18} /> Back to Leads
                </Link>

                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 rounded-3xl p-7 sm:p-10 text-white shadow-xl shadow-blue-200 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/15 rounded-2xl">
                            <FileSpreadsheet size={32} />
                        </div>
                        <div>
                            <p className="text-blue-100 text-sm font-semibold uppercase tracking-widest">
                                Lead Management
                            </p>
                            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
                                Bulk Upload
                            </h1>
                            <p className="text-blue-100 mt-2">
                                Import multiple customer leads using a CSV file.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
                        <h2 className="text-xl font-extrabold text-slate-800">
                            Upload CSV File
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Select your prepared CSV file below.
                        </p>

                        <label
                            htmlFor="csvFile"
                            className="mt-7 min-h-64 border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-2xl flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition group"
                        >
                            <div className="p-5 rounded-2xl bg-white text-blue-600 shadow-sm group-hover:scale-110 transition">
                                <Upload size={34} />
                            </div>

                            <h3 className="font-bold text-slate-800 mt-5">
                                {file ? file.name : 'Choose your CSV file'}
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                Click to browse files from your device
                            </p>

                            <span className="mt-4 px-4 py-2 rounded-lg bg-white border border-blue-100 text-blue-700 text-sm font-semibold">
                                Browse Files
                            </span>

                            <input
                                id="csvFile"
                                type="file"
                                accept=".csv,text/csv"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>

                        {file && (
                            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                    <FileSpreadsheet className="text-green-600 shrink-0" size={25} />
                                    <div className="min-w-0">
                                        <p className="font-bold text-green-800 truncate">{file.name}</p>
                                        <p className="text-xs text-green-700">
                                            {(file.size / 1024).toFixed(1)} KB
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        setFile(null)
                                        document.getElementById('csvFile').value = ''
                                    }}
                                    className="text-red-500 font-semibold text-sm hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        )}

                        {error && (
                            <div className="mt-5 p-4 rounded-xl bg-red-50 text-red-700 border border-red-200 flex items-center gap-2">
                                <AlertCircle size={19} /> {error}
                            </div>
                        )}

                        {result && (
                            <div className="mt-5 p-5 rounded-xl bg-green-50 border border-green-200">
                                <div className="flex items-center gap-2 text-green-700 font-bold">
                                    <CheckCircle size={21} />
                                    {result.message}
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <div className="bg-white rounded-xl p-4">
                                        <p className="text-sm text-slate-500">Uploaded</p>
                                        <h3 className="text-2xl font-extrabold text-green-600">
                                            {result.uploaded ?? 0}
                                        </h3>
                                    </div>
                                    <div className="bg-white rounded-xl p-4">
                                        <p className="text-sm text-slate-500">Invalid Rows</p>
                                        <h3 className="text-2xl font-extrabold text-red-500">
                                            {result.invalidRows ?? 0}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={handleUpload}
                            disabled={!file || loading}
                            className="w-full mt-6 flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <><Loader2 size={20} className="animate-spin" /> Uploading...</>
                            ) : (
                                <><Upload size={20} /> Upload Leads</>
                            )}
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
                                <FileSpreadsheet size={25} />
                            </div>

                            <h3 className="text-lg font-extrabold text-slate-800 mt-4">
                                CSV Format
                            </h3>
                            <p className="text-sm text-slate-500 mt-2">
                                Your CSV file must contain these column names:
                            </p>

                            <div className="mt-4 space-y-2">
                                {['customerName', 'phone', 'email', 'address', 'loanType', 'loanAmount'].map(item => (
                                    <div key={item} className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 rounded-lg px-3 py-2">
                                        <CheckCircle size={15} className="text-green-500" />
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={downloadSample}
                                className="w-full mt-5 flex items-center justify-center gap-2 py-3 rounded-xl border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 transition"
                            >
                                <Download size={18} /> Download Sample CSV
                            </button>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                            <h3 className="font-bold text-amber-800">Important Notes</h3>
                            <ul className="text-sm text-amber-800 mt-3 space-y-2 list-disc pl-5">
                                <li>Only CSV files are supported.</li>
                                <li>Customer name and phone are required.</li>
                                <li>Loan type must match the supported values.</li>
                                <li>Loan amount must be greater than zero.</li>
                                <li>Invalid rows will be skipped.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
             <Footer />
        </div>
    )
}

export default BulkUpload
