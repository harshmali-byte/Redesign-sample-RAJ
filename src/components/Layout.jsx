import { useMemo, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBars,
  faChevronRight,
  faCircleXmark,
  faEnvelope,
  faLocationDot,
  faPhone,
} from '@fortawesome/free-solid-svg-icons'
import { navLinks, company } from '../data/siteContent'
import { getImageByKeywords } from '../utils/blogImages'

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const logoImage = useMemo(() => getImageByKeywords(['logo', 'rajlogo', 'raj packers logo']), [])

  return (
    <div className="min-h-screen text-slate-900">
      <header className="sticky top-0 z-40 border-b border-[var(--rp-border)] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            {logoImage ? (
              <img src={logoImage} alt={`${company.name} logo`} className="h-9 w-auto object-contain sm:h-10" />
            ) : (
              <p className="text-xs font-bold tracking-wide">{company.name.toUpperCase()}</p>
            )}
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `rp-clickable rounded-md px-3 py-1.5 text-[11px] font-semibold transition ${
                    isActive
                      ? 'bg-[var(--rp-primary)] text-white shadow-sm'
                      : 'text-slate-500 hover:bg-[var(--rp-soft-surface)] hover:text-[var(--rp-primary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="rp-btn-accent rp-clickable hidden rounded-md px-3 py-1 text-[11px] font-semibold md:inline-flex">
            Get Quote
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="rp-btn-outline rp-clickable rounded-lg px-3 py-2 text-slate-700 md:hidden"
            aria-label="Open navigation menu"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 md:hidden" onClick={() => setMenuOpen(false)}>
          <aside className="ml-auto h-full w-72 bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-500">Navigation</p>
              <button type="button" className="text-slate-500" onClick={() => setMenuOpen(false)}>
                <FontAwesomeIcon icon={faCircleXmark} className="text-xl" />
              </button>
            </div>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="rp-btn-outline rp-clickable flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-slate-700"
                >
                  {link.label}
                  <FontAwesomeIcon icon={faChevronRight} className="text-xs text-slate-400" />
                </NavLink>
              ))}
            </div>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="rp-btn-accent rp-clickable mt-4 flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold"
            >
              Get Quote
            </Link>
          </aside>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="mt-10 border-t border-[var(--rp-border)] bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          <div>
            <p className="text-sm font-bold text-slate-900">{company.name}</p>
            <p className="mt-2 text-xs text-slate-500">
              Established in {company.founded}, Raj Packers serves B2B packaging requirements with dependable quality.
            </p>
          </div>
          <div className="space-y-3 text-xs text-slate-600">
            <p className="font-semibold uppercase tracking-wide text-[var(--rp-primary)]">Contact</p>
            <p className="flex items-start gap-2 leading-relaxed">
              <FontAwesomeIcon icon={faLocationDot} className="mt-1 text-[var(--rp-primary)]" /> {company.address}
            </p>
            <p className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} className="text-[var(--rp-primary)]" /> {company.phoneDisplay}
            </p>
            <p className="flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} className="text-[var(--rp-primary)]" /> {company.email}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--rp-primary)]">Quick Links</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <NavLink key={link.label} to={link.to} className="rp-link text-slate-600">
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-[var(--rp-border)] bg-[var(--rp-soft-surface)] py-4 text-center text-xs text-slate-500">
          Copyright © 2021 Raj Packers
        </div>
      </footer>
    </div>
  )
}

export default Layout
