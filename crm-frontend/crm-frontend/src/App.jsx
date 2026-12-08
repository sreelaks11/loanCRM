
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Authentication Pages
import Login from './Pages/Login'
import Register from './Pages/Register'

// Admin Pages
import AdminDashboard from './Admin/AdminDashboard'
import AllLeads from './Admin/AllLeads'
import CreateLead from './Admin/CreateLead'
import BulkUpload from './Admin/BulkUpload'
import LeadDistribution from './Admin/LeadDistribution'
import Employees from './Admin/Employees'
import Performance from './Admin/Performance'
import AdminFollowUps from './Admin/FollowUps'
import Documents from './Admin/Documents'
import Banks from './Admin/Banks'
import Loans from './Admin/Loans'
import Reports from './Admin/Reports'


// Staff Pages
import StaffDashboard from './Staff/StaffDashboard'
import MyLeads from './Staff/MyLeads'
import LeadDetails from './Staff/LeadDetails'
import CallHistory from './Staff/CallHistory'
import StaffFollowUps from './Staff/FollowUps'
import UploadDocuments from './Staff/UploadDocuments'
import MyLoans from './Staff/MyLoans'
import MyPerformance from './Staff/MyPerformance'

// Mobile Admin Pages
import MobileDashboard from './MobileAdmin/MobileDashboard'
import MobileLeads from './MobileAdmin/MobileLeads'
import MobileLeadDetails from './MobileAdmin/MobileLeadDetails'
import MobileEmployees from './MobileAdmin/MobileEmployees'
import MobileLeadDistribution from './MobileAdmin/MobileLeadDistribution'
import MobilePerformance from './MobileAdmin/MobilePerformance'
import MobileFollowUps from './MobileAdmin/MobileFollowUps'
import MobileDocuments from './MobileAdmin/MobileDocuments'
import MobileBanks from './MobileAdmin/MobileBanks'
import MobileLoans from './MobileAdmin/MobileLoans'
import MobileReports from './MobileAdmin/MobileReports'

import ProtectedRoute from './Components/ProtectedRoute'

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
                <Route path="/admin/leads" element={<ProtectedRoute role="admin"><AllLeads /></ProtectedRoute>} />
                <Route path="/admin/create-lead" element={<ProtectedRoute role="admin"><CreateLead /></ProtectedRoute>} />
                <Route path="/admin/bulk-upload" element={<ProtectedRoute role="admin"><BulkUpload /></ProtectedRoute>} />
                <Route path="/admin/distribution" element={<ProtectedRoute role="admin"><LeadDistribution /></ProtectedRoute>} />
                <Route path="/admin/employees" element={<ProtectedRoute role="admin"><Employees /></ProtectedRoute>} />
                <Route path="/admin/performance" element={<ProtectedRoute role="admin"><Performance /></ProtectedRoute>} />
                <Route path="/admin/follow-ups" element={<ProtectedRoute role="admin"><AdminFollowUps /></ProtectedRoute>} />
                <Route path="/admin/documents" element={<ProtectedRoute role="admin"><Documents /></ProtectedRoute>} />
                <Route path="/admin/banks" element={<ProtectedRoute role="admin"><Banks /></ProtectedRoute>} />
                <Route path="/admin/loans" element={<ProtectedRoute role="admin"><Loans /></ProtectedRoute>} />
                <Route path="/admin/reports" element={<ProtectedRoute role="admin"><Reports /></ProtectedRoute>} />


                

                {/* Staff Routes */}
                <Route path="/staff" element={<ProtectedRoute role="staff"><StaffDashboard /></ProtectedRoute>} />
                <Route path="/staff/leads" element={<ProtectedRoute role="staff"><MyLeads /></ProtectedRoute>} />
                <Route path="/staff/lead/:id" element={<ProtectedRoute role="staff"><LeadDetails /></ProtectedRoute>} />
                <Route path="/staff/calls" element={<ProtectedRoute role="staff"><CallHistory /></ProtectedRoute>} />
                <Route path="/staff/follow-ups" element={<ProtectedRoute role="staff"><StaffFollowUps /></ProtectedRoute>} />
                <Route path="/staff/documents" element={<ProtectedRoute role="staff"><UploadDocuments /></ProtectedRoute>} />
                <Route path="/staff/loans" element={<ProtectedRoute role="staff"><MyLoans /></ProtectedRoute>} />
                <Route path="/staff/performance" element={<ProtectedRoute role="staff"><MyPerformance /></ProtectedRoute>} />




                {/* Mobile Admin Routes */}
                <Route path="/mobile-admin" element={<ProtectedRoute role="admin"><MobileDashboard /></ProtectedRoute>} />
                <Route path="/mobile-admin/leads" element={<ProtectedRoute role="admin"><MobileLeads /></ProtectedRoute>} />
                <Route path="/mobile-admin/lead/:id" element={<ProtectedRoute role="admin"><MobileLeadDetails /></ProtectedRoute>} />
                <Route path="/mobile-admin/employees" element={<ProtectedRoute role="admin"><MobileEmployees /></ProtectedRoute>} />
                <Route path="/mobile-admin/distribution" element={<ProtectedRoute role="admin"><MobileLeadDistribution /></ProtectedRoute>} />
                <Route path="/mobile-admin/performance" element={<ProtectedRoute role="admin"><MobilePerformance /></ProtectedRoute>} />
                <Route path="/mobile-admin/follow-ups" element={<ProtectedRoute role="admin"><MobileFollowUps /></ProtectedRoute>} />
                <Route path="/mobile-admin/documents" element={<ProtectedRoute role="admin"><MobileDocuments /></ProtectedRoute>} />
                <Route path="/mobile-admin/banks" element={<ProtectedRoute role="admin"><MobileBanks /></ProtectedRoute>} />
                <Route path="/mobile-admin/loans" element={<ProtectedRoute role="admin"><MobileLoans /></ProtectedRoute>} />
                <Route path="/mobile-admin/reports" element={<ProtectedRoute role="admin"><MobileReports /></ProtectedRoute>} />

                {/* Not Found */}
                <Route path="*" element={<Navigate to="/login" />} />

            </Routes>
        </BrowserRouter>
    )
}

export default App
