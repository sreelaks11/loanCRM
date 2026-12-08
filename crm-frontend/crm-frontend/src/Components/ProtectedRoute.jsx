
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children, role }) => {

    const token = sessionStorage.getItem('usertoken')
    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    // Check login
    if (!token || !user) {
        return <Navigate to="/login" replace />
    }

    // Check user role
    if (user.role !== role) {
        if (user.role === 'admin') {
            return <Navigate to="/admin" replace />
        }

        if (user.role === 'staff') {
            return <Navigate to="/staff" replace />
        }

        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute
