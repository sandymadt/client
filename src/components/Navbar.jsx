// ...existing code...
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const pages = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/process', label: 'Process' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuId = 'primary-navigation';

  const toggleMenu = () => setOpen(v => !v);

  return (
    <header className="site-nav">
      <div className="nav-inner container">
        <NavLink to="/" className="brand">
          <img src="/logo.png" alt="" aria-hidden="true" className="brand-logo" />
          <span className="brand-text">Vishwakarma Wood Carvings</span>
        </NavLink>

        <button
          className="nav-toggle md:hidden"
          aria-label="Toggle menu"
          aria-controls={menuId}
          aria-expanded={open}
          onClick={toggleMenu}
        >
          ☰
        </button>

        <nav id={menuId}>
          <ul className={`nav-links ${open ? 'open' : ''}`}>
            {pages.map(p => (
              <li key={p.to}>
                <NavLink to={p.to} className={({isActive}) => isActive ? 'active' : ''} end onClick={() => setOpen(false)}>
                  {p.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
// ...existing code...