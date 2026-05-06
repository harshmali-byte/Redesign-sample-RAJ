import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getBlogPostBySlug, getRelatedBlogPosts } from '../data/siteContent'
import { getImageForBlogPost } from '../utils/blogImages'

function ArticleHeroImage({ tone, image, title }) {
  if (image) {
    return (
      <img
        src={image}
        alt={title}
        className="mt-5 h-52 w-full rounded-md object-cover"
      />
    )
  }

  const toneMap = {
    sand: 'from-[#f2e3cf] to-[#d9b58a]',
    blue: 'from-[#e6edf8] to-[#b3c9ea]',
    cream: 'from-[#f3e8d6] to-[#e4c59f]',
  }

  const selectedTone = toneMap[tone] || toneMap.sand

  return (
    <div className={`mt-5 h-52 rounded-md bg-gradient-to-r ${selectedTone} p-3`}>
      <div className="flex h-full items-center rounded-md bg-white/30 px-4">
        <div className="max-w-xs rounded-md bg-[var(--rp-primary)] p-3 text-white">
          <p className="text-[11px] font-semibold">Raj Packers</p>
          <p className="mt-1 text-xs leading-5">Industrial corrugated packaging insights</p>
        </div>
      </div>
    </div>
  )
}

function BlogDetailPage() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const relatedPosts = getRelatedBlogPosts(slug, 3)

  return (
    <div className="-mx-4 bg-[#d8e3df] px-4 py-6 sm:-mx-6 sm:px-6">
      <div className="mx-auto w-full max-w-3xl space-y-6">
      <Link to="/blog" className="rp-clickable inline-flex items-center gap-2 text-xs font-semibold text-[var(--rp-primary)]">
        <FontAwesomeIcon icon={faArrowLeft} /> Back to Blog
      </Link>

        <article className="rounded-md border border-[#c6d2cd] bg-white p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--rp-accent)]">
          {post.category} · {post.date}
        </p>
        <h1 className="rp-page-title mt-3 max-w-3xl">{post.title}</h1>
        <p className="rp-subtitle mt-4 max-w-3xl">{post.excerpt}</p>
          <ArticleHeroImage tone={post.heroImageTone} image={getImageForBlogPost(post)} title={post.title} />

          <div className="mt-6 space-y-6 text-sm leading-7 text-slate-700">
            {post.content.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold text-[var(--rp-text)]">{section.heading}</h2>
                {section.paragraphs?.map((line) => (
                  <p key={line} className="mt-2 text-slate-600">
                    {line}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </article>

        <section className="rounded-md border border-[#c6d2cd] bg-white p-6">
          <h2 className="text-lg font-semibold text-[var(--rp-text)]">Leave a Comment</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Your Name"
              className="rounded border border-[var(--rp-border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="rounded border border-[var(--rp-border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
            <textarea
              rows="4"
              placeholder="Write your comment..."
              className="sm:col-span-2 rounded border border-[var(--rp-border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--rp-primary)]"
            />
          </div>
          <button type="button" className="rp-btn-primary rp-clickable mt-4 rounded px-4 py-2 text-xs font-semibold text-white">
            Post Comment
          </button>
        </section>

        <section className="rounded-md border border-[#c6d2cd] bg-white p-6">
          <h2 className="text-lg font-semibold text-[var(--rp-text)]">Related Articles</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
          {relatedPosts.map((item) => (
            <Link
              key={item.slug}
              to={`/blog/${item.slug}`}
              className="rp-interactive-card rounded-md border border-[var(--rp-border)] p-4 text-sm text-slate-600 transition hover:border-[var(--rp-primary)]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{item.category}</p>
              <p className="mt-2 font-semibold text-slate-800">{item.title}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--rp-primary)]">
                Read More <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
              </span>
            </Link>
          ))}
        </div>
        </section>
      </div>
    </div>
  )
}

export default BlogDetailPage
