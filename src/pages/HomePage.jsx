import { useMemo } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faBoxOpen,
  faCalendarDays,
  faCheckCircle,
  faCube,
  faIndustry,
  faLocationDot,
  faShieldHalved,
  faTruckFast,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import SectionIntro from '../components/SectionIntro'
import ProductCard from '../components/ProductCard'
import { company, industries, products } from '../data/siteContent'
import { getImageByKeywords } from '../utils/blogImages'

function HomePage() {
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
  const watermark = useMemo(() => getImageByKeywords(['logo', 'raj logo', 'crest']), [])

  return (
    <div className="space-y-8">
      <section className="rp-card rounded-2xl p-6 md:p-7">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <SectionIntro
              eyebrow="About Us"
              title="Legacy of quality packaging since 1994."
              description="Trusted corrugated box manufacturing expertise serving industrial businesses in Vadodara and beyond."
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['1994', 'Established', faCalendarDays],
                ['30+', 'Years Experience', faUsers],
                ['14km', 'From Vadodara', faLocationDot],
                ['B2B', 'Industry Focus', faCube],
              ].map(([value, label, icon]) => (
                <article key={label} className="rp-card rounded-xl p-3 text-center">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-md bg-[var(--rp-soft-surface)] text-[var(--rp-accent)]">
                    <FontAwesomeIcon icon={icon} className="text-sm" />
                  </div>
                  <p className="mt-2 text-3xl text-xl font-semibold text-[var(--rp-primary)]">{value}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{label}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="rp-card overflow-hidden rounded-2xl p-2">
            {heroImage ? (
              <img src={heroImage} alt="Raj Packers facility and packaging operations" className="h-full min-h-[340px] w-full rounded-xl object-cover" />
            ) : null}
          </div>
        </div>
      </section>

      <section className="rp-card rounded-2xl p-6 md:p-7">
        <div className="grid gap-8 md:grid-cols-[1.35fr_0.95fr]">
          <div>
            <SectionIntro
              eyebrow="About Us"
              title="Best corrugated box manufacturers in Vadodara."
              description="Company profile and journey."
            />
            <div className="space-y-4 text-sm leading-7 text-slate-600">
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
            </div>
          </div>
          <div className="hidden items-center justify-center rounded-2xl border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] md:flex">
            {watermark ? <img src={watermark} alt="Raj Packers watermark" className="h-52 w-52 object-contain opacity-15" /> : null}
          </div>
        </div>
        <div className="mt-7 grid overflow-hidden rounded-xl border border-[var(--rp-border)] md:grid-cols-3">
          {[
            ['Innovation First', faShieldHalved, 'Focused on improving packaging methods and customer outcomes.'],
            ['Industry Trust', faCheckCircle, 'Known for reliable delivery and quality consistency in B2B operations.'],
            ['Purpose Driven', faIndustry, 'Solutions designed around customer requirements and practical utility.'],
          ].map(([title, icon, text]) => (
            <article key={title} className="flex items-start gap-4 border-b border-[var(--rp-border)] p-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--rp-border)] bg-white text-[var(--rp-accent)] shadow-sm">
                <FontAwesomeIcon icon={icon} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[var(--rp-text)]">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rp-card rounded-xl p-6 lg:p-8">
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

      <section className="rp-card rounded-xl p-6 lg:p-8">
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
          <article key={title} className="rp-card rounded-xl p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff2e7] text-[var(--rp-accent)]">
                <FontAwesomeIcon icon={icon} className="text-xs" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-500">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rp-card rounded-xl">
        <div className="bg-[var(--rp-soft-surface)] p-8">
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
