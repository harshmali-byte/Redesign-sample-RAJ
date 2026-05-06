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
      <header className="sticky top-0 z-40 border-b border-[var(--rp-border)] bg-white/95 shadow-[0_4px_12px_rgba(15,23,42,0.05)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link to="/" className="group flex items-center gap-2.5">
            {logoImage ? (
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rp-border)] bg-white p-1.5 shadow-sm">
                  <img src={logoImage} alt={`${company.name} logo`} className="h-full w-full rounded-full object-contain" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-extrabold tracking-tight text-[var(--rp-primary)]">{company.name}</p>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">Packaging Solutions</p>
                </div>
              </div>
            ) : (
              <p className="text-xs font-bold tracking-wide">{company.name.toUpperCase()}</p>
            )}
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `rp-clickable rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                    isActive
                      ? 'bg-[var(--rp-primary)] text-white shadow-sm'
                      : 'text-slate-700 hover:bg-[var(--rp-soft-surface)] hover:text-[var(--rp-primary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="rp-btn-accent rp-clickable hidden rounded-full px-3.5 py-1.5 text-[11px] font-semibold md:inline-flex">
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
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <div className="rp-card rounded-2xl p-6 sm:p-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.8fr]">
              <div>
                <p className="text-sm font-bold text-slate-900">{company.name}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Established in {company.founded}, Raj Packers serves B2B packaging requirements with dependable quality.
                </p>
                <Link
                  to="/contact"
                  className="rp-btn-primary rp-clickable mt-4 inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[11px] font-semibold"
                >
                  Get Quote
                </Link>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <p className="font-semibold uppercase tracking-wide text-[var(--rp-primary)]">Contact</p>
                <p className="flex items-start gap-2 leading-relaxed">
                  <FontAwesomeIcon icon={faLocationDot} className="mt-1 text-[var(--rp-primary)]" /> {company.address}
                </p>
                <a href={`tel:${company.phone}`} className="rp-link flex items-center gap-2">
                  <FontAwesomeIcon icon={faPhone} className="text-[var(--rp-primary)]" /> {company.phoneDisplay}
                </a>
                <a href={`mailto:${company.email}`} className="rp-link flex items-center gap-2">
                  <FontAwesomeIcon icon={faEnvelope} className="text-[var(--rp-primary)]" /> {company.email}
                </a>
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
          </div>
        </div>
        <div className="border-t border-[var(--rp-border)] bg-[var(--rp-soft-surface)] py-4 text-center text-xs text-slate-500">
          Copyright © {new Date().getFullYear()} Raj Packers
        </div>
      </footer>
    </div>
  )
}

export default Layout
