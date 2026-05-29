import { ProductGrid } from '@/components/ProductGrid'
import { useProducts } from '@/api/endpoints/products/products'

export function ListingsPage() {
  const { data, isLoading, isError, error } = useProducts()

  if (isLoading)
    return (
      <main>
        <p>Loading listings…</p>
      </main>
    )
  if (isError)
    return (
      <main>
        <p role="alert">Failed to load listings: {error.message}</p>
      </main>
    )

  return (
    <main>
      <h1>Browse vintage clothing</h1>
      <p>{data?.total ?? 0} items available</p>
      <ProductGrid products={data?.items ?? []} />
    </main>
  )
}
