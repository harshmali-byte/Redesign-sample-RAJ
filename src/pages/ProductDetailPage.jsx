import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getProductBySlug } from '../data/siteContent'
import { getImageByKeywords } from '../utils/blogImages'

function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)

  if (!product) {
    return <Navigate to="/products" replace />
  }

  const image = product.image || getImageByKeywords([product.name, ...(product.keywords || [])])

  return (
    <div className="space-y-8">
      <Link to="/products" className="rp-clickable inline-flex items-center gap-2 text-xs font-semibold text-[var(--rp-primary)]">
        <FontAwesomeIcon icon={faArrowLeft} /> Back to Products
      </Link>

      <section className="overflow-hidden rounded-xl border border-[var(--rp-border)] bg-white">
        <div className="h-40 bg-[linear-gradient(90deg,#e4edf6_0%,#ffffff_40%,#f7e3cf_100%)] px-6 py-6 sm:h-52 sm:px-10">
          <div className="flex h-full items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Product</p>
              <h1 className="rp-page-title mt-2">{product.name}</h1>
            </div>
          </div>
        </div>
        <div className="grid gap-6 px-6 py-8 sm:grid-cols-[1.1fr_1fr] sm:px-10">
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <p>{product.shortDescription}</p>
            <p>
              Mostly used by industrial and B2B buyers who need consistent strength, stackability and protection during
              storage and transit.
            </p>
            <p>
              Each {product.name.toLowerCase()} can be customized for size, ply combination and printing to match your
              exact product and shipping requirements.
            </p>
          </div>
          <div className="flex items-start justify-end">
            {image ? (
              <img
                src={image}
                alt={product.name}
                className="max-h-60 w-full max-w-sm rounded-md object-cover"
              />
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductDetailPage

