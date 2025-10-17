import React, { useState } from 'react'
import './login.css'
import { useNavigate } from 'react-router-dom'

export default function Signup(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    if (!email || !password || !confirm){
      setError('All fields are required')
      return
    }
    if (password !== confirm){
      setError('Passwords do not match')
      return
    }
    // Replace with real signup logic
    navigate('/login')
  }

  return (
    <div className="login-wrap">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <h2>Create account</h2>
        {error && <div className="error">{error}</div>}

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Choose a password" required />

        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat password" required />

        <div style={{display:'flex', gap: '0.5rem', marginTop: '0.5rem'}}>
          <button type="submit">Create account</button>
          <button type="button" className="secondary" onClick={() => navigate('/login')}>Back to login</button>
        </div>
      </form>
    </div>
  )
}
