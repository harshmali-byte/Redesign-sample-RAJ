import SectionIntro from '../components/SectionIntro'
import { getAllProducts } from '../data/siteContent'
import ProductCard from '../components/ProductCard'

function ProductsPage() {
  const allProducts = getAllProducts()

  return (
    <div className="space-y-8">
      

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
