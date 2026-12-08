
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, User, Phone, Mail, MapPin } from 'lucide-react'
import { getAllLeadsAPI, updateLeadStatusAPI } from '../Service/apiServices'

const MobileLeadDetails = () => {
    const { id } = useParams()
    const [lead, setLead] = useState(null)
    const [status, setStatus] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchLead = async () => {
            try {
                const res = await getAllLeadsAPI()
                const data = res.data
                const leads = Array.isArray(data) ? data : data.leads || []
                const found = leads.find(item => item._id === id)
                setLead(found)
                setStatus(found?.status || 'New')
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }
        fetchLead()
    }, [id])

    const handleUpdate = async () => {
        try {
            await updateLeadStatusAPI(id, { status })
            alert('Lead status updated')
        } catch (error) {
            alert(error.response?.data?.message || 'Update failed')
        }
    }

    if (loading) return <p className="p-8 text-center">Loading...</p>
    if (!lead) return <p className="p-8 text-center">Lead not found</p>

    return (
        <div className="min-h-screen bg-slate-100 pb-10">
<header className="w-full max-w-lg mx-auto bg-blue-700 text-white px-5 py-5 rounded-b-3xl shadow-lg">
                <Link to="/mobile-admin/leads" className="flex items-center gap-2">
                    <ArrowLeft size={20} /> Back to Leads
                </Link>
                <h1 className="text-2xl font-bold mt-6">Lead Details</h1>
                <p className="text-blue-100 text-sm mt-1">Customer information</p>
            </header>

            <main className="max-w-lg mx-auto px-4 mt-5 space-y-4">
                <section className="bg-white rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="bg-blue-100 text-blue-700 p-3 rounded-full">
                            <User size={25} />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg">
                                {lead.name || lead.customerName || 'Customer'}
                            </h2>
                            <p className="text-sm text-gray-500">Customer profile</p>
                        </div>
                    </div>

                    <div className="space-y-4 text-sm">
                        <p className="flex gap-3 items-center">
                            <Phone size={18} className="text-blue-600" />
                            {lead.phone || lead.mobile || 'No phone'}
                        </p>
                        <p className="flex gap-3 items-center break-all">
                            <Mail size={18} className="text-blue-600" />
                            {lead.email || 'No email'}
                        </p>
                        <p className="flex gap-3 items-center">
                            <MapPin size={18} className="text-blue-600" />
                            {lead.address || 'No address'}
                        </p>
                    </div>
                </section>

                <section className="bg-white rounded-2xl p-5 shadow-sm">
                    <h3 className="font-bold mb-4">Lead Information</h3>
                    <p className="text-sm text-gray-500">Current Status</p>

                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        className="w-full border rounded-xl p-3 mt-2 outline-none"
                    >
                        {['New', 'Interested', 'Not Interested', 'Follow Up', 'Converted'].map(item => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>

                    <button
                        onClick={handleUpdate}
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl mt-4 font-semibold"
                    >
                        Update Status
                    </button>
                </section>

                <Link
                    to="/mobile-admin/leads"
                    className="block text-center bg-white text-blue-700 rounded-xl p-3 font-semibold shadow-sm"
                >
                    Back to All Leads
                </Link>
            </main>
        </div>
    )
}

export default MobileLeadDetails
