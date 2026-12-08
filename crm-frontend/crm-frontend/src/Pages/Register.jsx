
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerAPI } from '../Service/apiServices'
import {
    User, Mail, Lock, Phone, Eye, EyeOff,
    ArrowRight, ShieldCheck
} from 'lucide-react'

const Register = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')
        setLoading(true)

        try {
            await registerAPI(formData)

            setSuccess('Registration successful! Please login.')

            setTimeout(() => {
                navigate('/login')
            }, 1500)

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Registration failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const inputClass = "w-full border border-slate-200 bg-slate-50 rounded-xl pl-12 pr-4 py-3 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 hover:border-blue-300"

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
                            Start your journey.
                            <br />
                            Work smarter.
                        </h2>

                        <p className="text-blue-100 mt-5 leading-7">
                            Create your account and manage leads,
                            customer follow-ups and loan applications
                            with ease.
                        </p>
                    </div>

                    <p className="text-sm text-blue-100">
                        © 2026 LoanCRM. All rights reserved.
                    </p>
                </div>

                {/* RIGHT SIDE */}
                <div className="p-7 sm:p-10 md:p-12">

                    <div className="mb-7">
                        <div className="md:hidden flex items-center gap-2 mb-7">
                            <ShieldCheck className="text-blue-600" size={30} />
                            <h1 className="text-2xl font-bold text-blue-700">
                                LoanCRM
                            </h1>
                        </div>

                        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
                            Join LoanCRM
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mt-2">
                            Create your account
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Enter your details to get started.
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-xl mb-5 text-sm">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* NAME */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Full Name
                            </label>

                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        {/* PHONE */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Phone Number
                            </label>

                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    required
                                    minLength={6}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl pl-12 pr-12 py-3 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 hover:border-blue-300"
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

                            <p className="text-xs text-slate-400 mt-2">
                                Password must contain at least 6 characters.
                            </p>
                        </div>

                        {/* SUBMIT */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                            {!loading && <ArrowRight size={20} />}
                        </button>

                    </form>

                    <p className="text-center text-sm text-slate-500 mt-7">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-blue-600 font-bold hover:text-indigo-700 transition"
                        >
                            Sign In
                        </Link>
                    </p>

                    <p className="text-center text-xs text-slate-400 mt-6">
                        Secure Registration · LoanCRM
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Register
