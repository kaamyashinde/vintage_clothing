import { Link } from 'react-router'
import type { CartItem } from '@/types'

export interface CartItemRowProps {
  item: CartItem
  onRemove: (productId: string) => void
}

export function CartItemRow({ item, onRemove }: CartItemRowProps) {
  const lineTotal = item.product.price * item.quantity

  return (
    <article>
      <h2>
        <Link to={`/listings/${item.product.id}`}>{item.product.title}</Link>
      </h2>
      <p>
        {item.product.brand} · Size {item.product.size}
      </p>
      <p>
        Qty: {item.quantity} · ${lineTotal.toFixed(2)}
      </p>
      <button type="button" onClick={() => onRemove(item.product.id)}>
        Remove
      </button>
    </article>
  )
}
