import { useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faBullseye, faEye, faLightbulb, faTrophy } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import SectionIntro from '../components/SectionIntro'
import { getImageByKeywords } from '../utils/blogImages'

function AboutPage() {
  const [activeTab, setActiveTab] = useState('vision')

  const tabContent = {
    vision:
      'Work with the vision EXPERIMENT - INNOVATE - DELIVER SATISFACTION TO CUSTOMER and provide products at competitive costs, while maintaining consistency in quality and service.',
    mission:
      'Work with the aim to achieve the leadership position in the industry by continuously improving the product management system while complying with statutory and regulatory requirements.',
  }

  const watermark = useMemo(
    () =>
      getImageByKeywords([
        'logo',
        'raj logo',
        'crest',
        'badge',
      ]),
    [],
  )

  return (
    <div className="space-y-8">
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
                our customers pack their goods in the best way possible.
              </p>
            </div>
          </div>

          <div className="relative hidden items-center justify-center rounded-2xl border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] md:flex">
            {watermark ? (
              <img src={watermark} alt="Raj Packers mark" className="h-48 w-48 opacity-16 object-contain" />
            ) : (
              <span className="text-7xl font-semibold text-[var(--rp-primary)]/12">R</span>
            )}
          </div>
        </div>

        <div className="mt-7 grid overflow-hidden rounded-xl border border-[var(--rp-border)] md:grid-cols-3">
          {[
            ['Innovation First', faLightbulb, 'Focused on improving packaging methods and customer outcomes.'],
            ['Industry Trust', faTrophy, 'Known for reliable delivery and quality consistency in B2B operations.'],
            ['Purpose Driven', faBullseye, 'Solutions designed around customer requirements and practical utility.'],
          ].map(([title, icon, body]) => (
            <article key={title} className="flex items-start gap-4 border-b border-[var(--rp-border)] p-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--rp-border)] bg-white text-[var(--rp-accent)] shadow-sm">
                <FontAwesomeIcon icon={icon} className="text-base" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[var(--rp-text)]">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rp-card rounded-2xl p-4 md:p-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('vision')}
            className={`rp-clickable inline-flex items-center gap-2 rounded-t-xl px-5 py-2 text-sm font-semibold transition ${
              activeTab === 'vision' ? 'bg-[var(--rp-primary)] text-white' : 'bg-[var(--rp-soft-surface)] text-slate-600'
            }`}
          >
            <FontAwesomeIcon icon={faEye} />
            Our Vision
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mission')}
            className={`rp-clickable inline-flex items-center gap-2 rounded-t-xl px-5 py-2 text-sm font-semibold transition ${
              activeTab === 'mission' ? 'bg-[var(--rp-primary)] text-white' : 'bg-[var(--rp-soft-surface)] text-slate-600'
            }`}
          >
            <FontAwesomeIcon icon={faBullseye} />
            Our Mission
          </button>
        </div>

        <div className="rounded-2xl border border-[var(--rp-border)] bg-[var(--rp-surface)] p-5">
          <div className="grid gap-5 md:grid-cols-[110px_1fr] md:items-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--rp-border)] bg-white text-3xl text-[var(--rp-accent)] shadow-sm md:mx-0">
              <FontAwesomeIcon icon={activeTab === 'vision' ? faEye : faBullseye} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[var(--rp-text)]">{activeTab === 'vision' ? 'Our Vision' : 'Our Mission'}</h3>
              <p className="mt-2 text-base leading-7 text-slate-600">
                {activeTab === 'vision' ? tabContent.vision : tabContent.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rp-card overflow-hidden rounded-2xl">
        <div
          className="p-6 md:p-8"
          style={{ backgroundImage: 'repeating-radial-gradient(circle at 100% 120%, rgba(179,141,98,0.18) 0 1px, transparent 1px 30px)' }}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Let&apos;s Work Together</p>
              <h3 className="rp-section-title mt-2 text-[var(--rp-primary)]">Partner with Raj Packers for dependable B2B packaging.</h3>
            </div>
            <Link
              to="/contact"
              className="rp-btn-accent rp-clickable inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
            >
              Contact Us <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
