import React, { useState } from 'react'
import './login.css'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    if (!email || !password){
      setError('Please enter both email and password')
      return
    }

    // Dummy submit — replace with real auth call
    // For now, navigate to home on success
    navigate('/')
  }

  return (
    <div className="login-wrap">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <h2>Sign in</h2>
        {error && <div className="error">{error}</div>}

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" required />

        <div style={{display:'flex', gap: '0.5rem', marginTop: '0.5rem'}}>
          <button type="submit">Log in</button>
          <button type="button" className="secondary" onClick={() => navigate('/signup')}>Create account</button>
        </div>
      </form>
    </div>
  )
}
