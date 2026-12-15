import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
// Uncomment the next line once you've saved the corrected logo as src/assets/logo.png
import logo from '../assets/naa-logo.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/pages', label: 'Pages' },
]
function NavItems({ onClick, itemClass }) {
  return (
    <>
      {links.map((l) => (
        <li key={l.to}>
          <NavLink
            to={l.to}
            end={l.to === '/'}
            onClick={onClick}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? 'font-bold underline' : ''}`
            }
          >
            {l.label}
          </NavLink>
        </li>
      ))}
      <li>
        <a href="#contact" onClick={onClick} className={itemClass}>
          Contact
        </a>
      </li>
    </>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-brand-900 text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3 text-lg font-bold leading-tight">
          <img src={logo} alt="Narok Albinism Association logo" className="h-12 w-auto" />
          <span>Narok Albinism Association</span>
        </Link>

        <button
          className="rounded p-2 text-2xl md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex gap-8 text-lg">
            <NavItems itemClass="hover:underline" />
          </ul>
        </nav>
      </div>

      {open && (
        <nav className="border-t border-brand-700 px-4 pb-3 md:hidden" aria-label="Mobile">
          <ul>
            <NavItems onClick={() => setOpen(false)} itemClass="block py-3 text-lg" />
          </ul>
        </nav>
      )}
    </header>
  )
}
