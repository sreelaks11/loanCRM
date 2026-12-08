
import { Link } from 'react-router-dom'
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-blue-950 via-indigo-950 to-blue-900 text-white mt-10">

            <div className="max-w-7xl mx-auto px-6 py-10">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold">
                            Loan<span className="text-blue-300">CRM</span>
                        </h2>

                        <p className="text-sm text-blue-100/70 mt-3 leading-6 max-w-sm">
                            Smart and reliable loan management platform
                            to manage leads, employees and customer interactions.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-sm text-blue-100/80">
                            <Link to="/admin" className="hover:text-blue-300 transition">
                                Admin Dashboard
                            </Link>

                            <Link to="/staff" className="hover:text-blue-300 transition">
                                Staff Dashboard
                            </Link>

                            <Link to="/login" className="hover:text-blue-300 transition">
                                Login
                            </Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">
                            Contact Information
                        </h3>

                        <div className="flex flex-col gap-3 text-sm text-blue-100/80">
                            <p className="flex items-center gap-3">
                                <Mail size={17} className="text-blue-300" />
                                Customer Support
                            </p>

                            <p className="flex items-center gap-3">
                                <Phone size={17} className="text-blue-300" />
                                Support Team
                            </p>

                            <p className="flex items-center gap-3">
                                <MapPin size={17} className="text-blue-300" />
                                Kerala, India
                            </p>
                        </div>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="border-t border-blue-800/70 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

                    <p className="text-xs text-blue-100/60 text-center">
                        © {new Date().getFullYear()} LoanCRM. All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs text-blue-100/70">
                        <ShieldCheck size={16} className="text-blue-300" />
                        Secure & Reliable Loan Management
                    </p>

                </div>

            </div>
        </footer>
    )
}

export default Footer
