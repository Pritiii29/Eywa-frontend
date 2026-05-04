import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export function RequireActivePlan({ children }) {
  const { hasActivePlan, user } = useAuth()

  if (user?.role !== 'client') {
    return <Navigate to="/login" replace />
  }
  if (!hasActivePlan) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}
