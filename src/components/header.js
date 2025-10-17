import React, { useEffect, useState } from 'react'
import './header.css'
import { NavLink } from 'react-router-dom'

const THEME_KEY = 'sports_theme'

const Header = () => {
  const activeStyle = { fontWeight: 'bold', textDecoration: 'underline' }
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light')

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  function toggleTheme(){
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="site-header">
      <div className='header'>
        <h1 className='logo'>
          <NavLink to="/">ABC COMPANY</NavLink>
        </h1>
        <nav className='navbar'>
          <NavLink to="/" end style={({ isActive }) => isActive ? activeStyle : undefined}>Home</NavLink>
          <NavLink to="/client" style={({ isActive }) => isActive ? activeStyle : undefined}>Client</NavLink>
          <NavLink to="/product" style={({ isActive }) => isActive ? activeStyle : undefined}>Product</NavLink>
          <NavLink to="/cart" style={({ isActive }) => isActive ? activeStyle : undefined}>Cart</NavLink>
          <NavLink to="/profile" style={({ isActive }) => isActive ? activeStyle : undefined}>Profile</NavLink>
          <NavLink to='/login' style={({ isActive }) => isActive ? activeStyle : undefined}>LogIn</NavLink>
          <button className="btn-toggle" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? 'Light' : 'Dark'}</button>
        </nav>
      </div>
    </header>
  )
}

export default Header
