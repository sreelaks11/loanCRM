
import { useEffect, useState } from 'react'
import { getAllStaffPerformanceAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'
import { PhoneCall, Target, TrendingUp, Users } from 'lucide-react'

const MobilePerformance = () => {
    const [performance, setPerformance] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPerformance = async () => {
            try {
                const response = await getAllStaffPerformanceAPI()
                const data = response.data

                setPerformance(
                    Array.isArray(data) ? data :
                    data.performance || data.staffPerformance || data.employees || []
                )
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load performance')
            } finally {
                setLoading(false)
            }
        }

        fetchPerformance()
    }, [])

    const totalCalls = performance.reduce(
        (sum, item) => sum + Number(item.totalCalls || item.callsMade || 0), 0
    )

    const totalCompleted = performance.reduce(
        (sum, item) => sum + Number(item.completedCalls || item.successfulCalls || 0), 0
    )

    return (
        <div className="min-h-screen bg-slate-100">
            <MobileAdminHeader />

            <main className="max-w-lg mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-slate-800">
                    Staff Performance
                </h1>
                <p className="text-sm text-slate-500 mt-1 mb-6">
                    Monitor employee call performance
                </p>

                {error && (
                    <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">
                        {error}
                    </p>
                )}

                {loading ? (
                    <p className="text-center py-12 text-slate-500">
                        Loading performance...
                    </p>
                ) : (
                    <>
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <Users className="text-blue-600" />
                                <h2 className="text-2xl font-bold mt-3">
                                    {performance.length}
                                </h2>
                                <p className="text-xs text-slate-500">Employees</p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <PhoneCall className="text-green-600" />
                                <h2 className="text-2xl font-bold mt-3">
                                    {totalCalls}
                                </h2>
                                <p className="text-xs text-slate-500">Total Calls</p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <Target className="text-orange-500" />
                                <h2 className="text-2xl font-bold mt-3">
                                    {totalCompleted}
                                </h2>
                                <p className="text-xs text-slate-500">Completed Calls</p>
                            </div>

                            <div className="bg-white rounded-2xl p-4 shadow-sm">
                                <TrendingUp className="text-purple-600" />
                                <h2 className="text-2xl font-bold mt-3">
                                    {totalCalls
                                        ? Math.round((totalCompleted / totalCalls) * 100)
                                        : 0}%
                                </h2>
                                <p className="text-xs text-slate-500">Completion Rate</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-5 shadow-sm">
                            <h2 className="font-bold text-slate-800 mb-4">
                                Employee Details
                            </h2>

                            {performance.length === 0 ? (
                                <p className="text-sm text-slate-500">
                                    No performance records available.
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {performance.map((item, index) => {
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
                                            <div
                                                key={item._id || item.employee?._id || index}
                                                className="border border-slate-100 rounded-xl p-4"
                                            >
                                                <div className="flex justify-between items-center mb-3">
                                                    <div>
                                                        <p className="font-semibold text-slate-800">
                                                            {name}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {item.employee?.email || item.email || ''}
                                                        </p>
                                                    </div>
                                                    <span className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full">
                                                        {calls} Calls
                                                    </span>
                                                </div>

                                                <div className="flex justify-between text-xs text-slate-500 mb-2">
                                                    <span>Completed: {completed}</span>
                                                    <span>
                                                        {calls
                                                            ? Math.round((completed / calls) * 100)
                                                            : 0}%
                                                    </span>
                                                </div>

                                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                                    <div
                                                        className="bg-blue-600 h-full rounded-full"
                                                        style={{
                                                            width: `${calls ? Math.min((completed / calls) * 100, 100) : 0}%`
                                                        }}
                                                    />
                                                </div>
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

export default MobilePerformance
