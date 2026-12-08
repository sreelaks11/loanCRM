
import { useEffect, useState } from 'react'
import {
    getAllLeadsAPI,
    getEmployeesAPI,
    distributeLeadsAPI
} from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'
import { Users, UserRound, RefreshCw, AlertCircle } from 'lucide-react'

const MobileLeadDistribution = () => {
    const [leads, setLeads] = useState([])
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [distributing, setDistributing] = useState(false)
    const [message, setMessage] = useState('')

    const fetchData = async () => {
        try {
            setLoading(true)

            const [leadRes, employeeRes] = await Promise.all([
                getAllLeadsAPI(),
                getEmployeesAPI()
            ])

            setLeads(leadRes.data.leads || leadRes.data || [])
            setEmployees(employeeRes.data.employees || employeeRes.data || [])
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Failed to load data'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleDistribution = async () => {
        if (!window.confirm('Are you sure you want to distribute leads?')) {
            return
        }

        try {
            setDistributing(true)
            setMessage('')

            const response = await distributeLeadsAPI()

            setMessage(response.data.message || 'Leads distributed successfully')
            await fetchData()
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Distribution failed'
            )
        } finally {
            setDistributing(false)
        }
    }

    const unassignedLeads = leads.filter(
        lead => !lead.assignedTo
    )

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">

                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Lead Distribution
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Manage and distribute customer leads
                    </p>
                </div>

                {message && (
                    <div className="mb-4 rounded-xl bg-blue-50 border border-blue-200 p-3 text-sm text-blue-700">
                        {message}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-12 text-slate-500">
                        Loading distribution data...
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 gap-3 mb-6">

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <Users className="text-blue-600" size={23} />
                                    <span className="text-xs text-slate-400">
                                        Total
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold mt-3">
                                    {leads.length}
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Total Leads
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <AlertCircle className="text-orange-500" size={23} />
                                    <span className="text-xs text-slate-400">
                                        Pending
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold mt-3">
                                    {unassignedLeads.length}
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Unassigned Leads
                                </p>
                            </div>

                        </div>

                        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-blue-100 p-3 rounded-xl">
                                    <RefreshCw className="text-blue-600" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-slate-800">
                                        Automatic Distribution
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        Distribute leads among employees
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm text-slate-600 mb-4">
                                Click below to distribute available leads using
                                your backend distribution logic.
                            </p>

                            <button
                                onClick={handleDistribution}
                                disabled={distributing || unassignedLeads.length === 0}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-semibold py-3 rounded-xl transition-all"
                            >
                                {distributing ? 'Distributing...' : 'Distribute Leads'}
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
                            <h2 className="font-bold text-slate-800 mb-4">
                                Employees ({employees.length})
                            </h2>

                            {employees.length === 0 ? (
                                <p className="text-sm text-slate-500">
                                    No employees found.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {employees.map(employee => (
                                        <div
                                            key={employee._id}
                                            className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0"
                                        >
                                            <div className="bg-blue-100 rounded-full p-3">
                                                <UserRound className="text-blue-600" size={20} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-sm text-slate-800">
                                                    {employee.name || employee.username}
                                                </p>
                                                <p className="text-xs text-slate-500 truncate">
                                                    {employee.email}
                                                </p>
                                            </div>

                                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                                {employee.isActive === false ? 'Inactive' : 'Active'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-2xl p-5 shadow-sm">
                            <h2 className="font-bold text-slate-800 mb-4">
                                Unassigned Leads ({unassignedLeads.length})
                            </h2>

                            {unassignedLeads.length === 0 ? (
                                <p className="text-sm text-green-600">
                                    All leads are assigned!
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {unassignedLeads.map(lead => (
                                        <div
                                            key={lead._id}
                                            className="border border-slate-100 rounded-xl p-3"
                                        >
                                            <p className="font-semibold text-sm text-slate-800">
                                                {lead.name || lead.customerName || 'Unnamed Lead'}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {lead.phone || lead.mobile || 'No phone number'}
                                            </p>
                                            <span className="inline-block mt-2 text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                                                Unassigned
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}

export default MobileLeadDistribution
