import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'

export function UserProfilePage() {
  const user = useAuthStore((state) => state.user)
  const cartCount = useCartStore((state) =>
    state.items.reduce((count, item) => count + item.quantity, 0),
  )

  return (
    <main>
      <h1>Profile</h1>
      <dl>
        <dt>Email</dt>
        <dd>{user?.email ?? 'Not available'}</dd>
        <dt>User ID</dt>
        <dd>{user?.sub ?? 'Not available'}</dd>
        <dt>Items in cart</dt>
        <dd>{cartCount}</dd>
      </dl>
    </main>
  )
}
