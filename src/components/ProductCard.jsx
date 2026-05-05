import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faBoxOpen } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <article className="rp-clickable flex h-full flex-col rounded-xl border border-[var(--rp-border)] bg-white p-5 hover:shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--rp-soft-surface)] text-[var(--rp-primary)]">
        <FontAwesomeIcon icon={faBoxOpen} />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{product.name}</h3>
      <p className="mt-2 text-sm text-slate-600">{product.shortDescription}</p>
      <Link
        to={`/products/${product.slug}`}
        className="rp-link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--rp-primary)]"
      >
        Get quote for this product <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
      </Link>
    </article>
  )
}

export default ProductCard

