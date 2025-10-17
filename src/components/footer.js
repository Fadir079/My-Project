import React from 'react'
import './footer.css'
import { NavLink } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} ABC COMPANY</div>
        <div className="links">
          <NavLink to="/privacy">Privacy</NavLink>
          <NavLink to="/terms">Terms</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </div>
    </footer>
  )
}
