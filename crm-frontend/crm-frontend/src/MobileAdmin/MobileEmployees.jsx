
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, RefreshCw, Search, UserCheck } from 'lucide-react'
import { getEmployeesAPI } from '../Service/apiServices'
import MobileAdminHeader from '../Components/MobileAdminHeader'

const MobileEmployees = () => {
    const [employees, setEmployees] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)

    const fetchEmployees = async () => {
        try {
            setLoading(true)
            const res = await getEmployeesAPI()
            const data = res.data

            setEmployees(
                Array.isArray(data)
                    ? data
                    : data.employees || data.users || []
            )
        } catch (error) {
            console.log(error)
            alert('Failed to load employees')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEmployees()
    }, [])

    const filtered = employees.filter(user =>
        (user.name || user.username || '')
            .toLowerCase()
            .includes(search.toLowerCase()) ||
        (user.email || '')
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    return (
        <div className="min-h-screen bg-slate-100 pb-8">
            <MobileAdminHeader />

            <header className="w-full max-w-lg mx-auto bg-blue-700 text-white px-5 py-5 rounded-b-3xl shadow-lg mt-3">
                <div className="flex justify-between items-center">
                    <Link to="/mobile-admin" className="flex items-center gap-2">
                        <span>← Dashboard</span>
                    </Link>

                    <button onClick={fetchEmployees}>
                        <RefreshCw size={20} />
                    </button>
                </div>

                <h1 className="text-2xl font-bold mt-6">Employees</h1>
                <p className="text-blue-100 text-sm mt-1">
                    Manage your team
                </p>

                <div className="mt-5 bg-white/15 rounded-xl p-4 flex gap-3 items-center">
                    <Users size={28} />
                    <div>
                        <p className="text-sm text-blue-100">Total Employees</p>
                        <h2 className="text-2xl font-bold">
                            {employees.length}
                        </h2>
                    </div>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-4 mt-5">
                <div className="bg-white rounded-xl p-3 flex gap-3 items-center shadow-sm">
                    <Search size={18} className="text-gray-400" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search employees..."
                        className="w-full outline-none text-sm"
                    />
                </div>

                {loading ? (
                    <p className="text-center py-10 text-gray-500">
                        Loading employees...
                    </p>
                ) : filtered.length === 0 ? (
                    <p className="bg-white rounded-xl p-8 text-center mt-4 text-gray-500">
                        No employees found
                    </p>
                ) : (
                    <div className="space-y-3 mt-4">
                        {filtered.map(user => (
                            <div
                                key={user._id}
                                className="bg-white rounded-2xl p-4 shadow-sm"
                            >
                                <div className="flex gap-3 items-center">
                                    <div className="bg-blue-100 text-blue-700 rounded-full p-3">
                                        <UserCheck size={22} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-gray-800 truncate">
                                            {user.name || user.username || 'Employee'}
                                        </h3>
                                        <p className="text-xs text-gray-500 truncate">
                                            {user.email}
                                        </p>
                                    </div>

                                    <span className={`text-xs px-3 py-1 rounded-full ${
                                        user.isActive === false
                                            ? 'bg-red-100 text-red-600'
                                            : 'bg-green-100 text-green-700'
                                    }`}>
                                        {user.isActive === false ? 'Inactive' : 'Active'}
                                    </span>
                                </div>

                                <div className="mt-4 pt-3 border-t flex justify-between text-xs text-gray-500">
                                    <span>Role: {user.role || 'Staff'}</span>
                                    <span>{user.phone || 'No phone'}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

export default MobileEmployees
