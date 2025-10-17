import React, { useState, useEffect } from 'react'
import './profile.css'
import { useNavigate } from 'react-router-dom'

const STORAGE_KEY = 'sports_user_profile'

export default function Profile(){
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({ name: '', email: '', bio: '' })
  const navigate = useNavigate()

  useEffect(() => {
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setProfile(JSON.parse(raw))
    } catch (err) { /* ignore */ }
  }, [])

  function save(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
    setEditing(false)
  }

  function logout(){
    // simple logout behavior: clear profile and go to login
    localStorage.removeItem(STORAGE_KEY)
    navigate('/login')
  }

  return (
    <div className="profile-wrap">
      <div className="profile-card">
        <div className="profile-header">
          <h2>User profile</h2>
          <div className="actions">
            <button onClick={() => setEditing(e => !e)} className="secondary">{editing ? 'Cancel' : 'Edit'}</button>
            <button onClick={logout} className="danger">Log out</button>
          </div>
        </div>

        {!editing ? (
          <div className="profile-view">
            <p><strong>Name:</strong> {profile.name || '—'}</p>
            <p><strong>Email:</strong> {profile.email || '—'}</p>
            <p><strong>Bio:</strong> {profile.bio || '—'}</p>
          </div>
        ) : (
          <div className="profile-edit">
            <label>Name</label>
            <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
            <label>Email</label>
            <input value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
            <label>Bio</label>
            <textarea value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
            <div style={{display:'flex', gap:8}}>
              <button onClick={save}>Save</button>
              <button onClick={() => setEditing(false)} className="secondary">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
