import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/types'

export interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return <p>No listings found.</p>
  }

  return (
    <section aria-label="Product listings">
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  )
}
