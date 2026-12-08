
import { useEffect, useState } from 'react'
import {
    Users, UserPlus, Search, RefreshCw, Edit,
    Power, Target, Phone, Mail, X, Save,
    Loader2, CheckCircle, AlertCircle
} from 'lucide-react'
import AdminHeader from '../Components/AdminHeader'
import {
    getEmployeesAPI,
    createEmployeeAPI,
    updateEmployeeAPI,
    toggleEmployeeStatusAPI,
    updateDailyTargetAPI
} from '../Service/apiServices'
import Footer from '../Components/Footer'

const Employees = () => {
    const [employees, setEmployees] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [targetEmployee, setTargetEmployee] = useState(null)
    const [targetValue, setTargetValue] = useState(100)

    const initialForm = {
        name: '',
        email: '',
        password: '',
        phone: '',
        dailyTarget: 100
    }

    const [formData, setFormData] = useState(initialForm)

    const fetchEmployees = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await getEmployeesAPI()
            setEmployees(
                Array.isArray(response.data)
                    ? response.data
                    : response.data?.employees || []
            )
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load employees')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEmployees()
    }, [])

    const filteredEmployees = employees.filter(employee =>
        employee.name?.toLowerCase().includes(search.toLowerCase()) ||
        employee.email?.toLowerCase().includes(search.toLowerCase()) ||
        employee.phone?.includes(search)
    )

    const activeCount = employees.filter(emp => emp.isActive).length
    const inactiveCount = employees.length - activeCount

    const openCreateForm = () => {
        setEditingId(null)
        setFormData(initialForm)
        setError('')
        setMessage('')
        setShowForm(true)
    }

    const openEditForm = (employee) => {
        setEditingId(employee._id)
        setFormData({
            name: employee.name || '',
            email: employee.email || '',
            password: '',
            phone: employee.phone || '',
            dailyTarget: employee.dailyTarget ?? 100
        })
        setError('')
        setMessage('')
        setShowForm(true)
    }

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            setError('Enter a valid 10-digit phone number')
            return
        }

        if (Number(formData.dailyTarget) < 1) {
            setError('Daily target must be at least 1')
            return
        }

        try {
            setSaving(true)

            const data = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                dailyTarget: Number(formData.dailyTarget)
            }

            if (editingId) {
                if (formData.password) data.password = formData.password
                await updateEmployeeAPI(editingId, data)
                setMessage('Employee updated successfully')
            } else {
                if (!formData.password) {
                    setError('Password is required for a new employee')
                    setSaving(false)
                    return
                }

                await createEmployeeAPI({
                    ...data,
                    password: formData.password
                })
                setMessage('Employee created successfully')
            }

            setShowForm(false)
            await fetchEmployees()
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to save employee')
        } finally {
            setSaving(false)
        }
    }

    const handleToggleStatus = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to change this employee account status?'
        )

        if (!confirmed) return

        try {
            setError('')
            setMessage('')
            await toggleEmployeeStatusAPI(id)
            setMessage('Employee status updated successfully')
            await fetchEmployees()
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to update employee status')
        }
    }

    const openTargetModal = (employee) => {
        setTargetEmployee(employee)
        setTargetValue(employee.dailyTarget ?? 100)
    }

    const handleTargetUpdate = async (e) => {
        e.preventDefault()

        if (Number(targetValue) < 1) {
            setError('Daily target must be at least 1')
            return
        }

        try {
            setSaving(true)
            setError('')
            await updateDailyTargetAPI(targetEmployee._id, {
                dailyTarget: Number(targetValue)
            })

            setTargetEmployee(null)
            setMessage('Daily target updated successfully')
            await fetchEmployees()
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to update daily target')
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <AdminHeader />

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
                    <div>
                        <p className="text-sm text-blue-600 font-bold uppercase tracking-widest">
                            Team Management
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
                            Employees
                        </h1>
                        <p className="text-slate-500 mt-2">
                            Manage your staff accounts and daily call targets.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={fetchEmployees}
                            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 transition"
                        >
                            <RefreshCw size={18} /> Refresh
                        </button>

                        <button
                            onClick={openCreateForm}
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 transition"
                        >
                            <UserPlus size={19} /> Add Employee
                        </button>
                    </div>
                </div>

                {message && (
                    <div className="mb-5 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 flex items-center gap-2">
                        <CheckCircle size={19} /> {message}
                    </div>
                )}

                {error && !showForm && (
                    <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2">
                        <AlertCircle size={19} /> {error}
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Total Employees</p>
                                <h2 className="text-3xl font-extrabold text-slate-800 mt-2">{employees.length}</h2>
                            </div>
                            <div className="p-4 bg-blue-100 text-blue-700 rounded-2xl"><Users size={25} /></div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Active Employees</p>
                                <h2 className="text-3xl font-extrabold text-green-600 mt-2">{activeCount}</h2>
                            </div>
                            <div className="p-4 bg-green-100 text-green-700 rounded-2xl"><CheckCircle size={25} /></div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Inactive Employees</p>
                                <h2 className="text-3xl font-extrabold text-red-600 mt-2">{inactiveCount}</h2>
                            </div>
                            <div className="p-4 bg-red-100 text-red-700 rounded-2xl"><Users size={25} /></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
                    <div className="relative">
                        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search by employee name, email or phone..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <h2 className="text-lg font-extrabold text-slate-800">Employee Directory</h2>
                        <p className="text-sm text-slate-500 mt-1">{filteredEmployees.length} employees found</p>
                    </div>

                    {loading ? (
                        <div className="py-16 text-center text-blue-600">
                            <RefreshCw size={28} className="animate-spin mx-auto mb-3" />
                            Loading employees...
                        </div>
                    ) : filteredEmployees.length === 0 ? (
                        <div className="py-16 text-center text-slate-500">
                            <Users size={40} className="mx-auto mb-3 text-slate-300" />
                            No employees found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 p-5">
                            {filteredEmployees.map(employee => (
                                <div key={employee._id} className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg hover:-translate-y-1 transition">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-lg">
                                                {employee.name?.charAt(0)?.toUpperCase()}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-extrabold text-slate-800 truncate">{employee.name}</h3>
                                                <p className="text-xs text-slate-500 mt-1">Staff Member</p>
                                            </div>
                                        </div>

                                        <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${employee.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                            {employee.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-3 text-sm text-slate-600">
                                        <p className="flex items-center gap-2 break-all"><Mail size={16} className="text-blue-500 shrink-0" /> {employee.email}</p>
                                        <p className="flex items-center gap-2"><Phone size={16} className="text-blue-500 shrink-0" /> {employee.phone || 'No phone number'}</p>
                                    </div>

                                    <div className="mt-5 p-4 rounded-xl bg-blue-50 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-blue-700">
                                            <Target size={19} />
                                            <span className="text-sm font-semibold">Daily Call Target</span>
                                        </div>
                                        <span className="font-extrabold text-blue-800">{employee.dailyTarget ?? 100}</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 mt-4">
                                        <button
                                            onClick={() => openEditForm(employee)}
                                            className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-50 text-blue-700 font-bold text-sm hover:bg-blue-100 transition"
                                        >
                                            <Edit size={16} /> Edit
                                        </button>

                                        <button
                                            onClick={() => openTargetModal(employee)}
                                            className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-sm hover:bg-indigo-100 transition"
                                        >
                                            <Target size={16} /> Target
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => handleToggleStatus(employee._id)}
                                        className={`w-full mt-2 flex items-center justify-center gap-2 py-2.5 rounded-lg font-bold text-sm transition ${employee.isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}
                                    >
                                        <Power size={16} />
                                        {employee.isActive ? 'Deactivate Employee' : 'Activate Employee'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {showForm && (
                <div className="fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <form onSubmit={handleSubmit} className="bg-white rounded-3xl w-full max-w-xl p-6 sm:p-8 shadow-2xl my-auto">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-2xl font-extrabold text-slate-800">
                                    {editingId ? 'Edit Employee' : 'Add Employee'}
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">Enter employee account details</p>
                            </div>
                            <button type="button" onClick={() => setShowForm(false)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                <input name="name" value={formData.name} onChange={handleChange} required placeholder="Employee name" className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="employee@example.com" className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">
                                    {editingId ? 'New Password (optional)' : 'Password'}
                                </label>
                                <input type="password" name="password" value={formData.password} onChange={handleChange} required={!editingId} minLength={6} placeholder={editingId ? 'Leave blank to keep current password' : 'Create password'} className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                                <input name="phone" value={formData.phone} onChange={handleChange} required maxLength={10} inputMode="numeric" placeholder="10-digit phone number" className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Daily Call Target</label>
                                <input type="number" name="dailyTarget" value={formData.dailyTarget} onChange={handleChange} min="1" required className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>

                        {error && (
                            <p className="mt-4 p-3 rounded-xl bg-red-50 text-red-700 text-sm">{error}</p>
                        )}

                        <div className="flex gap-3 mt-7">
                            <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50">
                                Cancel
                            </button>
                            <button type="submit" disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-lg transition disabled:opacity-60">
                                {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                                {editingId ? 'Save Changes' : 'Create Employee'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {targetEmployee && (
                <div className="fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
                    <form onSubmit={handleTargetUpdate} className="bg-white rounded-3xl w-full max-w-md p-7 shadow-2xl">
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-slate-800">Update Daily Target</h2>
                                <p className="text-sm text-slate-500 mt-1">{targetEmployee.name}</p>
                            </div>
                            <button type="button" onClick={() => setTargetEmployee(null)} className="p-2 rounded-xl bg-slate-100">
                                <X size={19} />
                            </button>
                        </div>

                        <label className="block text-sm font-bold text-slate-700 mb-2">Calls per day</label>
                        <input
                            type="number"
                            min="1"
                            value={targetValue}
                            onChange={e => setTargetValue(e.target.value)}
                            required
                            className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full mt-5 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold disabled:opacity-60"
                        >
                            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                            Update Target
                        </button>
                    </form>
                </div>
            )}
             <Footer />
        </div>
    )
}

export default Employees
