import { Link } from 'react-router'
import { ProductGrid } from '@/components/ProductGrid'
import { useProducts } from '@/api/endpoints/products/products'

export function HomePage() {
  const { data, isLoading, isError } = useProducts({ page: 1, pageSize: 6 })

  return (
    <main>
      <h1>Vintage Clothing Marketplace</h1>
      <p>Discover curated secondhand fashion from trusted sellers.</p>
      <p>
        <Link to="/listings">Browse all listings</Link>
      </p>

      <section aria-label="Featured listings">
        <h2>Featured listings</h2>
        {isLoading && <p>Loading…</p>}
        {isError && <p role="alert">Could not load featured listings.</p>}
        {data && <ProductGrid products={data.items} />}
      </section>
    </main>
  )
}
