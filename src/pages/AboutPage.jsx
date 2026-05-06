import { useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faBullseye, faEye, faLightbulb, faTrophy } from '@fortawesome/free-solid-svg-icons'
import SectionIntro from '../components/SectionIntro'
import { getImageByKeywords } from '../utils/blogImages'

function AboutPage() {
  const [activeTab, setActiveTab] = useState('vision')

  const aboutImage = useMemo(
    () =>
      getImageByKeywords([
        'about us',
        'raj packers',
        'corrugated box manufacturers',
        'vadodara',
        'innovation',
      ]),
    [],
  )

  const tabContent = {
    vision:
      'Work with the vision EXPERIMENT - INNOVATE - DELIVER SATISFACTION TO CUSTOMER and provide products at competitive costs, while maintaining consistency in quality and service.',
    mission:
      'Work with the aim to achieve the leadership position in the industry by continuously improving the product management system while complying with statutory and regulatory requirements.',
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-lg border border-[var(--rp-border)] bg-white">
        <div className="h-44 bg-[linear-gradient(90deg,#dcebdc_0%,#ffffff_40%,#f4e6cd_100%)] p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">About Us</p>
            <h1 className="rp-page-title mt-2">
              Legacy of quality packaging since 1994.
            </h1>
            <p className="rp-subtitle mt-3">
              Company profile, vision and mission aligned to dependable B2B packaging delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 rounded-xl border border-[var(--rp-border)] bg-white p-5 md:grid-cols-[1.1fr_1fr] md:p-8">
        <div>
          <SectionIntro
            eyebrow="About Us"
            title="Legacy of quality packaging since 1994."
            description="Trusted corrugated box manufacturing expertise serving industrial businesses in Vadodara and beyond."
          />
          <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
            {[
              ['1994', 'Established'],
              ['30+', 'Years Experience'],
              ['14km', 'From Vadodara'],
              ['B2B', 'Industry Focus'],
            ].map(([value, label]) => (
              <article key={label} className="rp-hover-card rounded-lg border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] p-3">
                <p className="text-xl font-semibold text-[var(--rp-primary)]">{value}</p>
                <p className="mt-1 text-[11px] text-slate-500">{label}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--rp-border)] bg-[var(--rp-soft-surface)]">
          {aboutImage ? (
            <img src={aboutImage} alt="About Raj Packers" className="h-full min-h-[280px] w-full object-cover" />
          ) : (
            <div className="flex h-full min-h-[280px] items-center justify-center bg-[#f3e5d2] p-4 text-sm text-slate-600">
              About image placeholder
            </div>
          )}
        </div>
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white p-5 md:p-8">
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
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ['Innovation First', faLightbulb, 'Focused on improving packaging methods and customer outcomes.'],
          ['Industry Trust', faTrophy, 'Known for reliable delivery and quality consistency in B2B operations.'],
          ['Purpose Driven', faBullseye, 'Solutions designed around customer requirements and practical utility.'],
        ].map(([title, icon, body]) => (
          <article key={title} className="rp-hover-card rounded-xl border border-[var(--rp-border)] bg-white p-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff1e5] text-[var(--rp-accent)]">
              <FontAwesomeIcon icon={icon} className="text-xs" />
            </div>
            <h3 className="mt-3 text-base font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{body}</p>
          </article>
        ))}
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white p-5 md:p-8">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('vision')}
            className={`rp-clickable inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'vision' ? 'bg-[var(--rp-primary)] text-white' : 'bg-[var(--rp-soft-surface)] text-slate-600'
            }`}
          >
            <FontAwesomeIcon icon={faEye} />
            Our Vision
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mission')}
            className={`rp-clickable inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'mission' ? 'bg-[var(--rp-primary)] text-white' : 'bg-[var(--rp-soft-surface)] text-slate-600'
            }`}
          >
            <FontAwesomeIcon icon={faBullseye} />
            Our Mission
          </button>
        </div>

        <div className="mt-4 rounded-lg border border-[var(--rp-border)] bg-[var(--rp-soft-surface)] p-5">
          <h3 className="text-lg font-semibold text-[var(--rp-text)]">{activeTab === 'vision' ? 'Our Vision' : 'Our Mission'}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {activeTab === 'vision' ? tabContent.vision : tabContent.mission}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-[var(--rp-border)] bg-white">
        <div className="bg-[linear-gradient(90deg,#dcebdc_0%,#ffffff_40%,#f4e6cd_100%)] p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Let&apos;s Work Together</p>
            <h3 className="rp-section-title mt-2 text-[var(--rp-primary)]">Partner with Raj Packers for dependable B2B packaging.</h3>
          </div>
          <a
            href="/contact"
            className="rp-btn-accent rp-clickable inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-semibold"
          >
            Contact Us <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
