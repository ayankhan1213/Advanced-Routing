import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navLinkClass = ({ isActive }) =>
  `block py-2 px-3 rounded-sm transition-all duration-200 ${
    isActive
      ? "bg-indigo-500 text-white shadow-sm shadow-indigo-500/40"
      : "text-slate-300 hover:bg-slate-800 hover:text-indigo-400"
  }`

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/products', label: 'Products' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-slate-900 text-white py-2 px-3 shadow-md relative">
      <nav className='flex justify-between items-center'>
        <p className='sm:text-4xl text-2xl font-semibold tracking-tight'>
          Self <span className='text-indigo-400'>Learning</span>
        </p>

        <div className='hidden md:flex gap-4 items-center'>
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className='md:hidden p-2 rounded-sm text-slate-300 hover:bg-slate-800 hover:text-indigo-400 transition-colors'
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <svg
            className='w-7 h-7'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            {isOpen ? (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            ) : (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16'
              />
            )}
          </svg>
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0'
        }`}
      >
        <div className='flex flex-col gap-2 pb-2'>
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={navLinkClass}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar