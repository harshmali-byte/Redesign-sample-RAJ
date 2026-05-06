import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faBoxOpen } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <article className="group rp-clickable flex h-full flex-col overflow-hidden rounded-lg border border-[var(--rp-border)] bg-white transition-shadow duration-200 hover:shadow-sm">
      {product.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--rp-soft-surface)]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--rp-primary)]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden
          />
        </div>
      ) : (
        <div className="flex h-24 items-center justify-center bg-[var(--rp-soft-surface)] text-[var(--rp-primary)]">
          <FontAwesomeIcon icon={faBoxOpen} className="text-2xl" />
        </div>
      )}
      <div className="flex min-h-0 flex-1 flex-col p-3.5">
        <h3 className="text-sm font-semibold tracking-tight text-slate-900">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-[11px] leading-5 text-slate-600">{product.shortDescription}</p>
        <Link
          to={`/products/${product.slug}`}
          className="rp-link mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--rp-primary)]"
          aria-label={`Get quote for ${product.name}`}
        >
          Deep Dive Into It
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-[10px] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  )
}

export default ProductCard

