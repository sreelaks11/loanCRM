
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginAPI } from '../Service/apiServices'
import {
    Mail, Lock, Eye, EyeOff,
    ArrowRight, ShieldCheck
} from 'lucide-react'

const Login = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await loginAPI(formData)
            const result = response.data

            const token = result.token || result.accessToken
            const user = result.user

            console.log('LOGIN RESPONSE:', result)
            console.log('LOGIN USER:', user)
            console.log('USER ROLE:', user?.role)

            if (!token || !user) {
                throw new Error('Invalid login response')
            }

            sessionStorage.setItem('usertoken', token)
            sessionStorage.setItem('user', JSON.stringify(user))

            if (user.role === 'admin') {
                navigate('/admin', { replace: true })
            } else if (user.role === 'staff') {
                navigate('/staff', { replace: true })
            } else {
                sessionStorage.clear()
                setError(`Invalid user role: ${user.role}`)
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-4 py-10">

            <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">

                {/* LEFT SIDE */}
                <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-10 text-white">

                    <div>
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-3 rounded-xl">
                                <ShieldCheck size={30} />
                            </div>
                            <h1 className="text-3xl font-bold">
                                LoanCRM
                            </h1>
                        </div>

                        <h2 className="text-4xl font-bold leading-tight mt-20">
                            Manage your work.
                            <br />
                            Achieve more.
                        </h2>

                        <p className="text-blue-100 mt-5 leading-7">
                            A smarter way to manage leads, employees,
                            customer follow-ups and loan applications.
                        </p>
                    </div>

                    <p className="text-sm text-blue-100">
                        © 2026 LoanCRM. All rights reserved.
                    </p>
                </div>

                {/* RIGHT SIDE */}
                <div className="p-7 sm:p-10 md:p-12">

                    <div className="mb-8">
                        <div className="md:hidden flex items-center gap-2 mb-8">
                            <ShieldCheck className="text-blue-600" size={30} />
                            <h1 className="text-2xl font-bold text-blue-700">
                                LoanCRM
                            </h1>
                        </div>

                        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
                            Welcome Back
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mt-2">
                            Sign in to your account
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Enter your details to continue.
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={20}
                                />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl pl-12 pr-4 py-3.5 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 hover:border-blue-300"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={20}
                                />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl pl-12 pr-12 py-3.5 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 hover:border-blue-300"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition"
                                >
                                    {showPassword
                                        ? <EyeOff size={20} />
                                        : <Eye size={20} />
                                    }
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                            {!loading && <ArrowRight size={20} />}
                        </button>

                    </form>

                    <p className="text-center text-sm text-slate-500 mt-8">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-blue-600 font-bold hover:text-indigo-700 transition"
                        >
                            Create Account
                        </Link>
                    </p>

                    <p className="text-center text-xs text-slate-400 mt-8">
                        Secure Login · LoanCRM
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Login
