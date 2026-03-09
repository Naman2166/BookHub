import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../api/bookApi'

function Signup() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    signup(username.trim(), password)
      .then(function () {
        navigate('/login')
      })
      .catch(function (err) {
        if (err && err.response && err.response.data && err.response.data.message) {
          setError(err.response.data.message)
        } else {
          setError('Signup failed')
        }
      })
      .finally(function () {
        setLoading(false)
      })
  }

  return (
    <div className="card" style={{ maxWidth: '520px', margin: '0 auto' }}>
      <h1 className="page-title">Sign up</h1>
      <p className="muted" style={{ marginBottom: '1rem' }}>Create a new account.</p>

      {error && <p style={{ color: '#dc2626', marginBottom: '1rem' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input value={username} onChange={function (e) { setUsername(e.target.value) }} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={function (e) { setPassword(e.target.value) }} required />
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Please wait...' : 'Create account'}
        </button>
      </form>

      <p className="muted" style={{ marginTop: '1rem' }}>
        Already have an account? <Link to="/login"><strong>Login</strong></Link>
      </p>
    </div>
  )
}

export default Signup

