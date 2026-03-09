import { Link, useNavigate } from 'react-router-dom'
import { getUser, logout } from '../auth/auth'

function Navbar() {
  const navigate = useNavigate()
  const user = getUser()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          BookHub
        </Link>
        <div className="nav-links">
          <Link to="/books" className="nav-link">Books</Link>
          <Link to="/add" className="nav-link">Add Book</Link>
          <Link to="/summarizer" className="nav-link">AI Summarizer</Link>

          {!user && (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link">Sign up</Link>
            </>
          )}

          {user && (
            <>
              <span className="nav-link" style={{ color: '#fff', opacity: 0.9 }}>
                Hi, <strong>{user.username}</strong>
              </span>
              <button type="button" className="btn btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
