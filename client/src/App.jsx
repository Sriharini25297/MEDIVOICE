import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { roleHome } from './utils/roleHome'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './components/AppLayout'
import Login from './pages/Login'
import HomePlaceholder from './pages/HomePlaceholder'
import ComingSoon from './pages/ComingSoon'

// "/" sends you to your own home page, or to login
function RootRedirect() {
  const { user, loading } = useAuth()
  if (loading) return null
  return <Navigate to={user ? roleHome[user.role] : '/login'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<div className="p-6">Register page (next step)</div>} />

      <Route
        path="/change-password"
        element={
          <ProtectedRoute skipPasswordCheck>
            <div className="p-6">Change password page (next step)</div>
          </ProtectedRoute>
        }
      />

      {/* Patient */}
      <Route
        path="/patient"
        element={
          <ProtectedRoute roles={['patient']}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomePlaceholder />} />
        <Route path="appointments" element={<ComingSoon />} />
        <Route path="prescriptions" element={<ComingSoon />} />
        <Route path="profile" element={<ComingSoon />} />
      </Route>

      {/* Doctor */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute roles={['doctor']}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomePlaceholder />} />
        <Route path="next-up" element={<ComingSoon />} />
        <Route path="appointments" element={<ComingSoon />} />
        <Route path="patients" element={<ComingSoon />} />
      </Route>

      {/* Pharmacist */}
      <Route
        path="/pharmacy"
        element={
          <ProtectedRoute roles={['pharmacist']}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomePlaceholder />} />
      </Route>

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['admin']}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomePlaceholder />} />
        <Route path="doctors" element={<ComingSoon />} />
        <Route path="pharmacists" element={<ComingSoon />} />
      </Route>

      <Route path="/unauthorized" element={<div className="p-6">You do not have access to this page.</div>} />
      <Route path="*" element={<div className="p-6">Page not found</div>} />
    </Routes>
  )
}