import { Link } from 'react-router'
import type { Product } from '@/types'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/listings/${product.id}`}>{product.title}</Link>
      </h2>
      <p>
        {product.brand} · {product.size} · {product.condition}
      </p>
      <p>{product.category}</p>
      <p>${product.price.toFixed(2)}</p>
    </article>
  )
}
