import SectionIntro from '../components/SectionIntro'
import { getAllProducts } from '../data/siteContent'
import ProductCard from '../components/ProductCard'

function ProductsPage() {
  const allProducts = getAllProducts()

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-lg border border-[var(--rp-border)] bg-white">
        <div className="h-44 bg-[linear-gradient(90deg,#e3e1f7_0%,#ffffff_40%,#f6e4cf_100%)] p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--rp-accent)]">Products</p>
            <h1 className="rp-page-title mt-2">
              Industrial packaging range for bulk business requirements.
            </h1>
            <p className="rp-subtitle mt-3">
              Explore corrugated product formats designed for transport safety, storage and scalable dispatch.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--rp-border)] bg-white p-8">
        <SectionIntro
          eyebrow="Our Products"
          title="Industrial packaging range for bulk business requirements."
          description="Original product lines from the existing Raj Packers website are preserved and presented in a cleaner, easier-to-scan structure."
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {allProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </section>
    </div>
  )
}

export default ProductsPage
