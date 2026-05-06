import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { company } from '../data/siteContent'

function ContactPage() {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-lg border border-[var(--rp-border)] bg-white">
        <div className="h-44 bg-[linear-gradient(90deg,#dfe7f9_0%,#ffffff_40%,#f7dfcf_100%)] p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Contact Us</p>
            <h1 className="rp-page-title mt-2">
              Request a free consultation and let&apos;s pack it for you.
            </h1>
            <p className="rp-subtitle mt-3">
              Reach Raj Packers directly for bulk packaging requirements, custom box sizing, and industrial dispatch needs.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="rp-hover-card rounded-xl border border-[var(--rp-border)] bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--rp-primary)]">Contact Information</p>
          <ul className="mt-4 space-y-4 text-sm text-slate-700">
            <li className="flex items-start gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="mt-1 text-[var(--rp-primary)]" />
              {company.address}
            </li>
            <li className="flex items-center gap-3">
              <FontAwesomeIcon icon={faPhone} className="text-[var(--rp-primary)]" />
              <a href={`tel:${company.phone}`} className="rp-link hover:text-[var(--rp-primary)]">
                {company.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="text-[var(--rp-primary)]" />
              <a href={`mailto:${company.email}`} className="rp-link hover:text-[var(--rp-primary)]">
                {company.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FontAwesomeIcon icon={faClock} className="text-[var(--rp-primary)]" />
              Mon - Sat | 9:30 AM - 7:00 PM
            </li>
          </ul>

          <div className="mt-6 rounded-lg border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Quick Note</p>
            <p className="mt-2 text-sm text-slate-600">
              For faster response, share product type, quantity and timeline in your first message.
            </p>
          </div>
        </article>

        <article className="rp-hover-card rounded-xl border border-[var(--rp-border)] bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--rp-primary)]">Send Inquiry</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Name"
              className="rounded border border-[var(--rp-border)] px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
            <input
              type="text"
              placeholder="Company"
              className="rounded border border-[var(--rp-border)] px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="rounded border border-[var(--rp-border)] px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
            <input
              type="email"
              placeholder="Email"
              className="rounded border border-[var(--rp-border)] px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
            <textarea
              rows="4"
              placeholder="Requirement details..."
              className="sm:col-span-2 rounded border border-[var(--rp-border)] px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
          </div>
          <button
            type="button"
            className="rp-btn-primary rp-clickable mt-4 rounded-md px-4 py-2 text-xs font-semibold"
          >
            Submit Inquiry
          </button>
        </article>
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white">
        <div className="bg-[linear-gradient(90deg,#dfe7f9_0%,#ffffff_40%,#f7dfcf_100%)] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--rp-accent)]">Quick Actions</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <a href={`tel:${company.phone}`} className="rp-btn-outline rp-clickable rounded-md px-4 py-3 text-center text-sm font-semibold text-[var(--rp-primary)]">
            <FontAwesomeIcon icon={faPhone} className="mr-2" />
            Call Now
          </a>
          <a href={`mailto:${company.email}`} className="rp-btn-primary rp-clickable rounded-md px-4 py-3 text-center text-sm font-semibold">
            <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
            Send Email
          </a>
          <a
            href="https://wa.me/917874724171"
            target="_blank"
            rel="noreferrer"
            className="rp-btn-accent rp-clickable rounded-md px-4 py-3 text-center text-sm font-semibold"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="mr-2" />
            WhatsApp
          </a>
        </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
