import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Anchor, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/marine-life', label: 'Marine life' },
  { to: '/ocean-science', label: 'Ocean science' },
  { to: '/threats', label: 'Threats' },
  { to: '/take-action', label: 'Take action' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="OceanCare home">
          <span className="brand-mark"><Anchor size={21} strokeWidth={2.2} /></span>
          <span>ocean<span className="brand-light">care</span></span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <div className={`nav-links${open ? ' nav-links-open' : ''}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              {link.label}
            </NavLink>
          ))}
          {user ? (
            <div className="nav-profile">
              <span>Hello, <strong>{user}</strong></span>
              <button type="button" className="nav-signout" onClick={() => { signOut(); closeMenu(); }}>Sign out</button>
            </div>
          ) : (
            <div className="nav-account-links">
              <NavLink to="/sign-in" onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Sign in</NavLink>
              <NavLink to="/sign-up" onClick={closeMenu} className="nav-signup">Create profile</NavLink>
            </div>
          )}
          <NavLink to="/quiz" onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-quiz active' : 'nav-quiz'}>
            Knowledge quiz
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
