
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Search, Trash2, Users, RefreshCw, Phone, Eye
} from 'lucide-react'
import { getAllLeadsAPI, deleteLeadAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'

const MobileLeads = () => {
    const [leads, setLeads] = useState([])
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('All')
    const [loading, setLoading] = useState(true)

    const fetchLeads = async () => {
        try {
            setLoading(true)
            const res = await getAllLeadsAPI()
            const data = res.data
            setLeads(Array.isArray(data) ? data : data.leads || [])
        } catch (error) {
            console.log(error)
            alert('Failed to load leads')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchLeads()
    }, [])

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this lead?')) return

        try {
            await deleteLeadAPI(id)
            setLeads(prev => prev.filter(lead => lead._id !== id))
            alert('Lead deleted successfully')
        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed')
        }
    }

    const filteredLeads = leads.filter(lead => {
        const name = lead.name || lead.customerName || ''
        const phone = lead.phone || lead.mobile || ''

        const matchesSearch =
            name.toLowerCase().includes(search.toLowerCase()) ||
            phone.toString().includes(search)

        const matchesStatus =
            status === 'All' || lead.status === status

        return matchesSearch && matchesStatus
    })

    return (
        <div className="min-h-screen bg-slate-100 pb-8">
            <MobileAdminHeader />

            <header className="w-full max-w-lg mx-auto bg-blue-700 text-white px-5 py-5 rounded-b-3xl shadow-lg mt-3">
                <div className="flex items-center justify-between">
                    <Link to="/mobile-admin" className="flex items-center gap-2">
                        <span>← Dashboard</span>
                    </Link>

                    <button onClick={fetchLeads}>
                        <RefreshCw size={20} />
                    </button>
                </div>

                <h1 className="text-2xl font-bold mt-6">All Leads</h1>
                <p className="text-blue-100 text-sm mt-1">
                    Manage your customer leads
                </p>

                <div className="bg-white/15 rounded-xl p-4 mt-5 flex items-center gap-3">
                    <Users size={28} />
                    <div>
                        <p className="text-sm text-blue-100">Total Leads</p>
                        <h2 className="text-2xl font-bold">{leads.length}</h2>
                    </div>
                </div>
            </header>

            <main className="px-4 mt-5 max-w-lg mx-auto">
                <div className="bg-white rounded-xl flex items-center gap-3 px-4 py-3 shadow-sm">
                    <Search size={19} className="text-gray-400" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search name or phone..."
                        className="w-full outline-none text-sm"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto py-4">
                    {['All', 'New', 'Interested', 'Not Interested', 'Converted'].map(item => (
                        <button
                            key={item}
                            onClick={() => setStatus(item)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap ${
                                status === item
                                    ? 'bg-blue-700 text-white'
                                    : 'bg-white text-gray-600'
                            }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="flex justify-between items-center mb-3">
                    <h2 className="font-bold text-gray-800">Lead List</h2>
                    <span className="text-xs text-gray-500">
                        {filteredLeads.length} results
                    </span>
                </div>

                {loading ? (
                    <p className="text-center py-10 text-gray-500">
                        Loading leads...
                    </p>
                ) : filteredLeads.length === 0 ? (
                    <div className="bg-white rounded-xl p-8 text-center text-gray-500">
                        No leads found
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredLeads.map(lead => (
                            <div key={lead._id} className="bg-white rounded-2xl p-4 shadow-sm">
                                <div className="flex justify-between gap-3">
                                    <div>
                                        <h3 className="font-bold text-gray-800">
                                            {lead.name || lead.customerName || 'Unnamed Lead'}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {lead.phone || lead.mobile || 'No phone'}
                                        </p>
                                    </div>

                                    <span className="h-fit bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full">
                                        {lead.status || 'New'}
                                    </span>
                                </div>

                                <div className="border-t mt-4 pt-3 flex justify-between items-center">
                                    <span className="text-xs text-gray-500">
                                        {lead.email || 'No email'}
                                    </span>

                                    <div className="flex gap-4">
                                        <Link
                                            to={`/mobile-admin/lead/${lead._id}`}
                                            className="text-blue-600"
                                        >
                                            <Eye size={19} />
                                        </Link>

                                        {(lead.phone || lead.mobile) && (
                                            <a
                                                href={`tel:${lead.phone || lead.mobile}`}
                                                className="text-green-600"
                                            >
                                                <Phone size={18} />
                                            </a>
                                        )}

                                        <button
                                            onClick={() => handleDelete(lead._id)}
                                            className="text-red-500"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

export default MobileLeads
