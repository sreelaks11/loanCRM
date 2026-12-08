
import { useEffect, useState } from 'react'
import { getReportsAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'
import { BarChart3, Users, PhoneCall, TrendingUp, Target } from 'lucide-react'

const MobileReports = () => {
    const [reports, setReports] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await getReportsAPI()
                const data = response.data

                setReports(
                    Array.isArray(data) ? data :
                    data.reports || data.performance || data.employees || []
                )
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load reports')
            } finally {
                setLoading(false)
            }
        }

        fetchReports()
    }, [])

    const totalCalls = reports.reduce(
        (sum, item) => sum + Number(item.totalCalls || item.callsMade || 0), 0
    )

    const totalLeads = reports.reduce(
        (sum, item) => sum + Number(item.totalLeads || item.leadsAssigned || 0), 0
    )

    const totalCompleted = reports.reduce(
        (sum, item) => sum + Number(item.completedCalls || item.successfulCalls || 0), 0
    )

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800">Reports</h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Overall team performance summary
                    </p>
                </div>

                {error && (
                    <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">
                        {error}
                    </p>
                )}

                {loading ? (
                    <p className="text-center py-12 text-slate-500">
                        Loading reports...
                    </p>
                ) : (
                    <>
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <Users className="text-blue-600" />
                                <h2 className="text-2xl font-bold mt-3">{reports.length}</h2>
                                <p className="text-xs text-slate-500">Staff Members</p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <Target className="text-orange-500" />
                                <h2 className="text-2xl font-bold mt-3">{totalLeads}</h2>
                                <p className="text-xs text-slate-500">Total Leads</p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <PhoneCall className="text-green-600" />
                                <h2 className="text-2xl font-bold mt-3">{totalCalls}</h2>
                                <p className="text-xs text-slate-500">Total Calls</p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <TrendingUp className="text-purple-600" />
                                <h2 className="text-2xl font-bold mt-3">{totalCompleted}</h2>
                                <p className="text-xs text-slate-500">Completed Calls</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-5 shadow-sm">
                            <div className="flex items-center gap-2 mb-4">
                                <BarChart3 className="text-blue-600" />
                                <h2 className="font-bold text-slate-800">
                                    Staff Performance Report
                                </h2>
                            </div>

                            {reports.length === 0 ? (
                                <p className="text-sm text-slate-500">
                                    No report data available.
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {reports.map((item, index) => {
                                        const name =
                                            item.employee?.name ||
                                            item.employee?.username ||
                                            item.name ||
                                            item.username ||
                                            'Employee'

                                        const calls = Number(
                                            item.totalCalls || item.callsMade || 0
                                        )

                                        const completed = Number(
                                            item.completedCalls ||
                                            item.successfulCalls || 0
                                        )

                                        return (
                                            <div key={item._id || index}
                                                className="border-b border-slate-100 pb-4 last:border-0">
                                                <div className="flex justify-between gap-2 mb-2">
                                                    <p className="font-semibold text-sm text-slate-800">
                                                        {name}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        {calls} calls
                                                    </p>
                                                </div>

                                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                                    <div
                                                        className="bg-blue-600 h-full rounded-full"
                                                        style={{
                                                            width: `${calls ? Math.min((completed / calls) * 100, 100) : 0}%`
                                                        }}
                                                    />
                                                </div>

                                                <p className="text-xs text-slate-500 mt-2">
                                                    Completed: {completed}
                                                </p>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}

export default MobileReports
