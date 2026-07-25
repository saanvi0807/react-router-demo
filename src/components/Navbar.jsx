import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="brand">RouterDemo</span>
      <div className="links">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => (isActive ? 'link active' : 'link')}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
