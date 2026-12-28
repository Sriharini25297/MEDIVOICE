import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ roles, skipPasswordCheck = false, children }) {
  const { user, loading } = useAuth()

  // still checking the token: wait, don't redirect yet
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  // staff with a temporary password must change it first
  if (user.mustChangePassword && !skipPasswordCheck) {
    return <Navigate to="/change-password" replace />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}