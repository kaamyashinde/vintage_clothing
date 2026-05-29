import { Link } from 'react-router'
import { CartItemRow } from '@/components/CartItemRow'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'

export function CartPage() {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const getTotal = useCartStore((state) => state.getTotal)
  const accessToken = useAuthStore((state) => state.accessToken)
  const total = getTotal()

  if (items.length === 0) {
    return (
      <main>
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/listings">Browse listings</Link>
      </main>
    )
  }

  return (
    <main>
      <h1>Your cart</h1>
      <ul>
        {items.map((item) => (
          <li key={item.product.id}>
            <CartItemRow item={item} onRemove={removeItem} />
          </li>
        ))}
      </ul>
      <p>Subtotal: ${total.toFixed(2)}</p>
      {accessToken ? (
        <p>
          <Link to="/checkout">Proceed to checkout</Link>
        </p>
      ) : (
        <p>
          <Link to="/login">Log in</Link> to checkout.
        </p>
      )}
    </main>
  )
}
