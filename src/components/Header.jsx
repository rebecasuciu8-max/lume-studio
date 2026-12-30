import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const links = [
  ['Home', '/'],
  ['Portfolio', '/portfolio'],
  ['About', '/about'],
  ['Contact', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <NavLink to="/" className="brand photographer-brand" onClick={() => setOpen(false)}>
        <img src={`${import.meta.env.BASE_URL}images/rebeca-signature-white.png`} alt="Szabo Rebeca Photography" />
        <span className="brand-sub">LUMÉ<br />STUDIO</span>
      </NavLink>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        <span></span><span></span>
      </button>
      <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <NavLink className="nav-cta" to="/contact" onClick={() => setOpen(false)}>Let's talk <span>↗</span></NavLink>
      </nav>
    </header>
  )
}