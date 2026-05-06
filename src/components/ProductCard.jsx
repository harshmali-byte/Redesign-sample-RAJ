import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faBoxOpen } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <article className="group rp-clickable flex h-full flex-col overflow-hidden rounded-xl border border-[var(--rp-border)] bg-white shadow-[0_1px_2px_rgba(31,41,55,0.06)] transition-shadow duration-200 hover:border-[var(--rp-primary)]/25 hover:shadow-md">
      {product.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--rp-soft-surface)]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
      <div className="flex min-h-0 flex-1 flex-col p-5 pt-4">
        <h3 className="text-base font-semibold tracking-tight text-slate-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>
        <Link
          to={`/products/${product.slug}`}
          className="rp-clickable mt-4 flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--rp-border)] bg-gradient-to-b from-white to-[var(--rp-soft-surface)] px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--rp-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ring-1 ring-transparent transition-[border-color,box-shadow,background-color,transform] duration-200 hover:border-[var(--rp-primary)] hover:shadow-[0_6px_20px_rgba(17,27,74,0.12)] hover:ring-[var(--rp-primary)]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rp-primary)] active:translate-y-px"
          aria-label={`Get quote for ${product.name}`}
        >
          <span className="leading-snug">Deep Dive Into It</span>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--rp-primary)] text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 group-hover:bg-[var(--rp-accent)] group-hover:shadow-md">
            <FontAwesomeIcon
              icon={faArrowRight}
              className="text-[11px] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </div>
    </article>
  )
}

export default ProductCard

