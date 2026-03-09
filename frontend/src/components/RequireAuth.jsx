import { Navigate } from 'react-router-dom'
import { getUser } from '../auth/auth'

function RequireAuth(props) {
  const user = getUser()
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return props.children
}

export default RequireAuth

