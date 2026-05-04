import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export function RequireClient({ children }) {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated || user?.role !== 'client') {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    )
  }
  return children
}
