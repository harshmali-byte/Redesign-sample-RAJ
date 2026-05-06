import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { blogPosts } from '../data/siteContent'
import { getImageForBlogPost } from '../utils/blogImages'

function BlogThumb({ index, image, title }) {
  const tones = [
    'from-[#efe1ce] to-[#d6b58e]',
    'from-[#e6edf6] to-[#b8c9df]',
    'from-[#f3e8d8] to-[#e4c9a7]',
  ]
  const tone = tones[index % tones.length]

  if (image) {
    return (
      <img
        src={image}
        alt={title}
        className="h-28 w-full rounded-md object-cover"
        loading="lazy"
      />
    )
  }

  return (
    <div className={`h-28 w-full rounded-md bg-gradient-to-r ${tone} p-2`}>
      <div className="flex h-full items-end justify-between rounded-md bg-white/25 p-2">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-700">Raj Packers</span>
      </div>
    </div>
  )
}

function BlogPage() {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-lg border border-[var(--rp-border)] bg-white">
        <div className="h-44 bg-[linear-gradient(90deg,#d8e5cf_0%,#ffffff_35%,#f3ddbf_100%)] p-6 sm:p-8">
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Blog</p>
            <h1 className="rp-page-title mt-2">
              Insights on corrugated packaging and B2B supply needs.
            </h1>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="group rp-interactive-card rounded-md border border-[var(--rp-border)] bg-white p-3 text-inherit no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rp-primary)]"
            aria-label={`Read ${post.title}`}
          >
            <BlogThumb index={index} image={getImageForBlogPost(post)} title={post.title} />
            <div className="pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                {post.category} · {post.date}
              </p>
              <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-5 text-slate-800">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-500">{post.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[var(--rp-primary)]">
                Read More <FontAwesomeIcon icon={faArrowRight} className="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}

export default BlogPage
