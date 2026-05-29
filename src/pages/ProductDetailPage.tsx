import { Link, useParams } from 'react-router'
import { useProduct } from '@/api/endpoints/products/products'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cartStore'

export function ProductDetailPage() {
  const { id = '' } = useParams()
  const { data: product, isLoading, isError, error } = useProduct(id)
  const addItem = useCartStore((state) => state.addItem)

  if (isLoading)
    return (
      <main>
        <p>Loading product…</p>
      </main>
    )
  if (isError)
    return (
      <main>
        <p role="alert">Failed to load product: {error.message}</p>
      </main>
    )
  if (!product)
    return (
      <main>
        <p>Product not found.</p>
      </main>
    )

  return (
    <main>
      <p>
        <Link to="/listings">Back to listings</Link>
      </p>
      <h1>{product.title}</h1>
      <p>{product.brand}</p>
      <p>Size: {product.size}</p>
      <p>Condition: {product.condition}</p>
      <p>Category: {product.category}</p>
      <p>${product.price.toFixed(2)}</p>
      <p>{product.description}</p>
      <Button type="button" onClick={() => addItem(product)}>
        Add to cart
      </Button>
    </main>
  )
}
