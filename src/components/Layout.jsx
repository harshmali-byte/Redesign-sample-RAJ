import { useMemo, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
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
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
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
                  `rp-clickable rounded-md px-3 py-2 text-xs font-medium transition ${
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

          <Link to="/contact" className="rp-btn-accent rp-clickable hidden rounded-md px-3 py-1.5 text-[11px] font-semibold md:inline-flex">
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

      <footer className="mt-10 border-t border-[var(--rp-border)] bg-[var(--rp-bg)]">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          <div className="rp-card rounded-2xl p-5 md:p-6">
            <div className="grid gap-6 md:grid-cols-[1fr_1.1fr_1fr]">
              <div className="md:pr-4 md:border-r md:border-[var(--rp-border)]">
                <div className="flex items-center gap-2">
                  {logoImage ? <img src={logoImage} alt={`${company.name} logo`} className="h-8 w-8 rounded-full border border-[var(--rp-border)] p-1 bg-white" /> : null}
                  <p className="text-2xl font-bold text-[var(--rp-primary)]">{company.name}</p>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Established in {company.founded}, Raj Packers serves B2B packaging requirements with dependable quality.
                </p>
                <Link to="/contact" className="rp-btn-primary rp-clickable mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
                  Get Quote <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </Link>
              </div>

              <div className="md:px-4 md:border-r md:border-[var(--rp-border)]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--rp-primary)]">Contact</p>
                <div className="mt-3 space-y-3 text-sm text-slate-600">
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
              </div>

              <div className="md:pl-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--rp-primary)]">Quick Links</p>
                <div className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
                  {navLinks.map((link) => (
                    <NavLink key={link.label} to={link.to} className="rp-link inline-flex items-center gap-2 text-slate-600">
                      <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">Copyright © {new Date().getFullYear()} Raj Packers</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
