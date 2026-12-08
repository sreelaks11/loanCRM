
import { useEffect, useState } from 'react'
import {
    Share2, Users, UserCheck, RefreshCw,
    CheckCircle, AlertCircle, Loader2, ArrowRight
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getAllLeadsAPI,
    getEmployeesAPI,
    distributeLeadsAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const LeadDistribution = () => {
    const [leads, setLeads] = useState([])
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [distributing, setDistributing] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const fetchData = async () => {
        try {
            setLoading(true)
            setError('')

            const [leadRes, employeeRes] = await Promise.all([
                getAllLeadsAPI(),
                getEmployeesAPI()
            ])

            setLeads(Array.isArray(leadRes.data) ? leadRes.data : [])
            setEmployees(
                Array.isArray(employeeRes.data)
                    ? employeeRes.data
                    : employeeRes.data?.employees || []
            )
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load distribution data')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const unassignedLeads = leads.filter(lead => !lead.assignedTo)
    const assignedLeads = leads.filter(lead => lead.assignedTo)

    const handleDistribute = async () => {
        if (unassignedLeads.length === 0) {
            setError('There are no unassigned leads to distribute.')
            return
        }

        if (employees.length === 0) {
            setError('No active employees available.')
            return
        }

        const confirmed = window.confirm(
            `Distribute ${unassignedLeads.length} unassigned leads among active employees?`
        )

        if (!confirmed) return

        try {
            setDistributing(true)
            setError('')
            setMessage('')

            const response = await distributeLeadsAPI()

            setMessage(response.data?.message || 'Leads distributed successfully.')
            await fetchData()
        } catch (err) {
            setError(err.response?.data?.message || 'Lead distribution failed.')
        } finally {
            setDistributing(false)
        }
    }

    const employeeCounts = employees.map(employee => ({
        ...employee,
        leadCount: leads.filter(
            lead => String(lead.assignedTo?._id || lead.assignedTo) === String(employee._id)
        ).length
    }))

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm text-blue-600 font-bold uppercase tracking-widest">
                            Lead Management
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Lead Distribution
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Distribute unassigned customer leads among your team.
                        </p>
                    </div>

                    <button
                        onClick={fetchData}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-white border border-blue-200 text-blue-700 rounded-xl font-bold hover:bg-blue-50 transition"
                    >
                        <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                        Refresh
                    </button>
                </div>

                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 rounded-3xl p-7 sm:p-9 text-white shadow-xl shadow-blue-200 mb-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-white/15 rounded-xl">
                                    <Share2 size={28} />
                                </div>
                                <span className="text-blue-100 font-semibold uppercase tracking-widest text-sm">
                                    Automatic Assignment
                                </span>
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-extrabold mt-5">
                                Distribute Leads Equally
                            </h2>
                            <p className="text-blue-100 mt-2 max-w-xl">
                                Automatically assign all unassigned leads to active staff members in a round-robin sequence.
                            </p>
                        </div>

                        <div className="bg-white/10 border border-white/20 rounded-2xl p-5 min-w-48">
                            <p className="text-blue-100 text-sm">Available Leads</p>
                            <p className="text-4xl font-extrabold mt-1">
                                {loading ? '—' : unassignedLeads.length}
                            </p>

                            <button
                                onClick={handleDistribute}
                                disabled={loading || distributing || unassignedLeads.length === 0 || employees.length === 0}
                                className="w-full mt-4 flex items-center justify-center gap-2 bg-white text-blue-700 py-3 rounded-xl font-extrabold hover:bg-blue-50 hover:-translate-y-0.5 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {distributing ? (
                                    <><Loader2 size={18} className="animate-spin" /> Distributing</>
                                ) : (
                                    <><Share2 size={18} /> Distribute Now</>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {message && (
                    <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 flex items-center gap-2">
                        <CheckCircle size={20} /> {message}
                    </div>
                )}

                {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2">
                        <AlertCircle size={20} /> {error}
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-semibold">Total Leads</p>
                                <h3 className="text-3xl font-extrabold text-slate-800 mt-2">
                                    {loading ? '—' : leads.length}
                                </h3>
                            </div>
                            <div className="p-4 bg-blue-100 text-blue-700 rounded-2xl">
                                <Users size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-semibold">Unassigned Leads</p>
                                <h3 className="text-3xl font-extrabold text-amber-600 mt-2">
                                    {loading ? '—' : unassignedLeads.length}
                                </h3>
                            </div>
                            <div className="p-4 bg-amber-100 text-amber-700 rounded-2xl">
                                <AlertCircle size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-semibold">Assigned Leads</p>
                                <h3 className="text-3xl font-extrabold text-green-600 mt-2">
                                    {loading ? '—' : assignedLeads.length}
                                </h3>
                            </div>
                            <div className="p-4 bg-green-100 text-green-700 rounded-2xl">
                                <UserCheck size={25} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-extrabold text-slate-800">Employee Workload</h2>
                                <p className="text-sm text-slate-500 mt-1">Currently assigned leads per employee</p>
                            </div>
                            <Users className="text-blue-600" size={23} />
                        </div>

                        {loading ? (
                            <p className="p-10 text-center text-slate-500">Loading employees...</p>
                        ) : employees.length === 0 ? (
                            <p className="p-10 text-center text-slate-500">No active employees found.</p>
                        ) : (
                            <div className="p-5 space-y-5">
                                {employeeCounts.map(employee => {
                                    const percentage = leads.length
                                        ? Math.round(employee.leadCount / leads.length * 100)
                                        : 0

                                    return (
                                        <div key={employee._id}>
                                            <div className="flex items-center justify-between gap-3 mb-2">
                                                <div className="min-w-0">
                                                    <p className="font-bold text-slate-800 truncate">{employee.name}</p>
                                                    <p className="text-xs text-slate-500 truncate">{employee.email}</p>
                                                </div>
                                                <span className="shrink-0 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold text-sm">
                                                    {employee.leadCount} leads
                                                </span>
                                            </div>

                                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </section>

                    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-5 sm:p-6 border-b border-slate-100">
                            <h2 className="text-lg font-extrabold text-slate-800">Distribution Summary</h2>
                            <p className="text-sm text-slate-500 mt-1">Current lead assignment overview</p>
                        </div>

                        <div className="p-6 space-y-5">
                            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg text-blue-600">
                                        <Users size={20} />
                                    </div>
                                    <span className="font-semibold text-slate-700">Total Leads</span>
                                </div>
                                <span className="font-extrabold text-xl text-blue-700">{leads.length}</span>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg text-amber-600">
                                        <AlertCircle size={20} />
                                    </div>
                                    <span className="font-semibold text-slate-700">Waiting for Assignment</span>
                                </div>
                                <span className="font-extrabold text-xl text-amber-700">{unassignedLeads.length}</span>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg text-green-600">
                                        <UserCheck size={20} />
                                    </div>
                                    <span className="font-semibold text-slate-700">Successfully Assigned</span>
                                </div>
                                <span className="font-extrabold text-xl text-green-700">{assignedLeads.length}</span>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg text-indigo-600">
                                        <Users size={20} />
                                    </div>
                                    <span className="font-semibold text-slate-700">Active Employees</span>
                                </div>
                                <span className="font-extrabold text-xl text-indigo-700">{employees.length}</span>
                            </div>

                            <div className="pt-3 border-t border-slate-100">
                                <p className="text-xs text-slate-500 flex items-center gap-2">
                                    <ArrowRight size={15} />
                                    Automatic distribution uses round-robin assignment.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
             <Footer />
        </div>
    )
}

export default LeadDistribution
