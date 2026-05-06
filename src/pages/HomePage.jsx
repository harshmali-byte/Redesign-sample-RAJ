import { useMemo } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faBoxOpen,
  faCheckCircle,
  faIndustry,
  faShieldHalved,
  faTruckFast,
} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import SectionIntro from '../components/SectionIntro'
import ProductCard from '../components/ProductCard'
import { company, getHomeStats, industries, products } from '../data/siteContent'
import { getImageByKeywords } from '../utils/blogImages'

function TextureBlock({ tone = 'light' }) {
  const base = tone === 'light' ? 'bg-[#f7e8d5]' : 'bg-[#f0dcc3]'
  return (
    <div className={`h-full min-h-[190px] rounded-xl ${base} p-3`}>
      <div className="h-full rounded-lg bg-[linear-gradient(180deg,#d1aa80_0%,#c89763_100%)] p-2">
        <div className="flex h-full flex-col justify-center gap-1 rounded-md bg-[linear-gradient(180deg,#e7c39c_0%,#c58c58_100%)] px-3">
          {Array.from({ length: 9 }).map((_, idx) => (
            <span key={idx} className="block h-2 rounded bg-[#b57b46]/65" />
          ))}
        </div>
      </div>
    </div>
  )
}

function HomePage() {
  const homeStats = getHomeStats()
  const yearsTrust = homeStats[1]?.[0] || company.experience

  const heroImage = useMemo(
    () =>
      getImageByKeywords([
        'corrugated box',
        'packaging',
        'raj packers',
        'hero',
      ]),
    [],
  )

  return (
    <div className="space-y-8">

      <section className="grid gap-8 rounded-xl border border-[var(--rp-border)] bg-white p-6 lg:grid-cols-[1.08fr_0.92fr] lg:p-8">
        <div className="px-1">
          <p className="inline-flex rounded-full border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--rp-primary)]">Trusted Since 1994</p>
          <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4.3vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-[var(--rp-text)]">
            Premium corrugated packaging for{' '}
            <span className="text-[var(--rp-accent)] italic">India&apos;s</span> industries.
          </h2>
          <p className="rp-subtitle mt-4 max-w-xl">
            Established in 1994, Raj Packers is among the first corrugated box manufacturers in Vadodara and serves
            pharmaceuticals, engineering, food, automobile, and FMCG industries.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              to="/products"
              className="rp-btn-primary rp-clickable inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold"
            >
              View Products <FontAwesomeIcon icon={faArrowRight} />
            </Link>
            <Link
              to="/contact"
              className="rp-btn-outline rp-clickable rounded-md px-4 py-2.5 text-xs font-semibold text-[var(--rp-text)]"
            >
              Request a Quote
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <FontAwesomeIcon icon={faTruckFast} className="text-[10px] text-[var(--rp-accent)]" />
              Pan-India delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FontAwesomeIcon icon={faShieldHalved} className="text-[10px] text-[var(--rp-accent)]" />
              30+ years legacy
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FontAwesomeIcon icon={faCheckCircle} className="text-[10px] text-[var(--rp-accent)]" />
              First HDPE laminated in Gujarat
            </span>
          </div>
        </div>
        <div className="relative rounded-[1.35rem] border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] p-3 shadow-[0_8px_20px_rgba(79,47,33,0.12)]">
          <span className="absolute left-8 top-1.5 h-3 w-14 -rotate-[8deg] rounded-sm bg-[#e8cf6d]/85 shadow-sm" />
          <span className="absolute right-8 top-4 rotate-[9deg] rounded border border-[#d38e54] bg-[#f5d8b6] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#b85a22]">
            Made in Vadodara
          </span>
          {heroImage ? (
            <img
              src={heroImage}
              alt="Corrugated packaging by Raj Packers"
              className="h-full min-h-[220px] w-full rounded-[1rem] object-cover"
            />
          ) : (
            <TextureBlock />
          )}
          <div className="absolute bottom-5 left-5 rounded-lg bg-[var(--rp-primary)] px-3 py-2 text-white shadow-lg">
            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f0d7be]">Years of trust</p>
            <p className="text-3xl font-extrabold leading-none">{yearsTrust}</p>
          </div>
          <div className="absolute bottom-5 right-5 rounded-full bg-[var(--rp-accent)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-sm">
            QC Verified
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-0 overflow-hidden rounded-xl border border-[var(--rp-border)] bg-white text-center sm:grid-cols-4">
        {homeStats.map(([value, label]) => (
          <div key={label} className="border-r border-[var(--rp-border)] px-4 py-6 last:border-r-0 [&:nth-child(2)]:sm:border-r [&:nth-child(2)]:border-r-0">
            <p className="text-lg font-semibold text-[var(--rp-primary)]">{value}</p>
            <p className="mt-1 text-[11px] text-slate-500">{label}</p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white p-6 lg:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="inline-flex rounded-full border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--rp-accent)]">About Us</p>
          <h2 className="rp-section-title mt-3">
            Best corrugated box manufacturers in Vadodara.
          </h2>
          <Link
            to="/about"
            className="rp-link mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[var(--rp-primary)]"
          >
            Read full about profile <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
        <div className="space-y-3 text-sm leading-6 text-slate-500">
          <p>
            Established in year 1994, we at Raj Packers were among the first few corrugated box manufacturers in
            Vadodara. With over 26 years of experience in the field, today we have earned an immense goodwill in
            packing industry.
          </p>
          <p>
            Our manufacturing unit is located approximately 14kms away from Vadodara district at POR Ramangamdi GIDC.
            We have been successful in catering multiple industries, including pharmaceuticals, engineering, food,
            automobile, FMCG, etc.
          </p>
          <p>
            We take pride in being the first corrugated box manufacturer to innovate HDPE Laminated boxes in Gujarat.
            We hold a legacy of being the only HDPE Laminated box supplier in Vadodara.
          </p>
          <p>
            Under ownership of Mr.Siraj Zia, Raj Packers has always been on a path of constant innovation and helping
            customers pack their goods in the best possible way.
          </p>
          <div className="pt-3 text-xs font-medium text-slate-400">
            Trusted by industries across Vadodara region for practical packaging solutions.
          </div>
        </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-[var(--rp-border)] bg-white p-5">
            <h3 className="text-base font-semibold text-[var(--rp-primary)]">Our Vision</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              EXPERIMENT - INNOVATE - DELIVER SATISFACTION TO CUSTOMER, while providing products at competitive costs
              with consistency in quality and service.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--rp-border)] bg-white p-5">
            <h3 className="text-base font-semibold text-[var(--rp-primary)]">Our Mission</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Achieve industry leadership by continuously improving product management systems while complying with
              statutory and regulatory requirements.
            </p>
          </article>
        </div>
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white p-6 lg:p-8">
        <SectionIntro
          eyebrow="Products"
          title="High quality corrugated packaging, made to spec."
          description="We manufacture and supply durable packaging formats for industrial transportation and storage."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white p-6 lg:p-8">
        <h2 className="rp-section-title mx-auto max-w-md text-center">
          Built on dependability and decades of expertise.
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ['Dependability', faShieldHalved, 'Commitment and quality satisfaction are core to our process.'],
            ['Product Quality', faCheckCircle, 'Error-free operations and dependable packaging output.'],
            ['On-Time Delivery', faTruckFast, 'Prompt manufacturing and dispatch for industry needs.'],
            ['Industrial Focus', faIndustry, 'Purpose-built products for Pharma, FMCG, Automobile and Engineering.'],
            ['Affordable Solutions', faBoxOpen, 'Designed as per requirement so cost and performance stay balanced.'],
            ['24/7 Support', faCheckCircle, 'Responsive assistance for uninterrupted packaging operations.'],
          ].map(([title, icon, text]) => (
            <article key={title} className="rounded-xl border border-[var(--rp-border)] bg-white p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#ead6bd] text-[var(--rp-primary)]">
                <FontAwesomeIcon icon={icon} className="text-xs" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-500">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white">
        <div className="bg-[linear-gradient(90deg,#f3dfc6_0%,#f8ecdd_40%,#efd7bb_100%)] p-8">
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Request Consultation</p>
            <h3 className="rp-section-title mt-2 text-[var(--rp-primary)]">Let&apos;s pack it for you.</h3>
            <p className="rp-subtitle mt-3 max-w-md">
              Share your packaging requirement and our team will guide the right product and specification.
            </p>
            <Link
              to="/contact"
              className="rp-btn-accent rp-clickable mt-5 inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold"
            >
              Get In Touch <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
          <div className="space-y-2 text-xs text-slate-600">
            <p className="font-semibold text-[var(--rp-primary)]">Contact</p>
            <p>Address: {company.address}</p>
            <p>Phone: {company.phoneDisplay}</p>
            <p>Email: {company.email}</p>
            <p className="pt-2 text-slate-500">Industries: {industries.join(' | ')}</p>
          </div>
        </div>
        </div>
      </section>

      <section className="py-2 text-center text-[11px] text-slate-400">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          {['Home', 'About Us', 'Products', 'Blog', 'Contact Us'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
