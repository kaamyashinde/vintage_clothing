import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { CheckoutForm } from '@/components/CheckoutForm'
import { useCreateOrder } from '@/api/endpoints/orders/orders'
import { useCartStore } from '@/store/cartStore'
import type { CheckoutFormValues } from '@/types'

export function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const getTotal = useCartStore((state) => state.getTotal)
  const clearCart = useCartStore((state) => state.clearCart)
  const [orderId, setOrderId] = useState<string | null>(null)
  const createOrder = useCreateOrder({
    onSuccess: (order) => {
      clearCart()
      setOrderId(order.id)
      toast.success('Order placed successfully')
    },
    onError: () => {
      toast.error('Failed to place order')
    },
  })

  const total = getTotal()

  if (items.length === 0 && !orderId) {
    return (
      <main>
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link to="/listings">Browse listings</Link>
      </main>
    )
  }

  if (orderId) {
    return (
      <main>
        <h1>Order confirmed</h1>
        <p>Your order #{orderId} has been placed.</p>
        <Link to="/listings">Continue shopping</Link>
      </main>
    )
  }

  const handleSubmit = (values: CheckoutFormValues) => {
    createOrder.mutate({
      items: items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
      ...values,
    })
  }

  return (
    <main>
      <h1>Checkout</h1>
      <section aria-label="Order summary">
        <h2>Order summary</h2>
        <ul>
          {items.map((item) => (
            <li key={item.product.id}>
              {item.product.title} × {item.quantity} — $
              {(item.product.price * item.quantity).toFixed(2)}
            </li>
          ))}
        </ul>
      </section>
      <CheckoutForm total={total} onSubmit={handleSubmit} isSubmitting={createOrder.isPending} />
      <p>
        <Link to="/cart">Back to cart</Link>
      </p>
    </main>
  )
}
