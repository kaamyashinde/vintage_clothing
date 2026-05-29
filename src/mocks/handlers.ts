import { http, HttpResponse } from 'msw'
import { initialProducts } from '@/mocks/data/products'
import type { CartItem, CreateOrderInput, CreateProductInput, Order, Product } from '@/types'

const products: Product[] = [...initialProducts]
let cartItems: CartItem[] = []
const orders: Order[] = []

function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export const handlers = [
  http.get('/api/health', () => {
    return HttpResponse.json({ status: 'ok' })
  }),

  http.get('/api/products', ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page') ?? '1')
    const pageSize = Number(url.searchParams.get('pageSize') ?? '20')
    const category = url.searchParams.get('category')
    const filtered = category
      ? products.filter((product) => product.category === category)
      : products
    const start = (page - 1) * pageSize
    const items = filtered.slice(start, start + pageSize)

    return HttpResponse.json({
      items,
      total: filtered.length,
      page,
      pageSize,
    })
  }),

  http.get('/api/products/:id', ({ params }) => {
    const product = findProduct(String(params.id))
    if (!product) {
      return HttpResponse.json({ message: 'Product not found' }, { status: 404 })
    }
    return HttpResponse.json(product)
  }),

  http.post('/api/products', async ({ request }) => {
    const body = (await request.json()) as CreateProductInput
    const product: Product = {
      id: String(products.length + 1),
      ...body,
      sellerId: 'seller-1',
      createdAt: new Date().toISOString(),
    }
    products.unshift(product)
    return HttpResponse.json(product, { status: 201 })
  }),

  http.get('/api/cart', () => {
    return HttpResponse.json({ items: cartItems })
  }),

  http.post('/api/cart', async ({ request }) => {
    const body = (await request.json()) as { productId: string; quantity?: number }
    const product = findProduct(body.productId)
    if (!product) {
      return HttpResponse.json({ message: 'Product not found' }, { status: 404 })
    }

    const quantity = body.quantity ?? 1
    const existing = cartItems.find((item) => item.product.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      cartItems.push({ product, quantity })
    }

    return HttpResponse.json({ items: cartItems })
  }),

  http.delete('/api/cart/:id', ({ params }) => {
    const productId = String(params.id)
    cartItems = cartItems.filter((item) => item.product.id !== productId)
    return HttpResponse.json({ items: cartItems })
  }),

  http.post('/api/orders', async ({ request }) => {
    const body = (await request.json()) as CreateOrderInput
    const items: CartItem[] = body.items
      .map((entry) => {
        const product = findProduct(entry.productId)
        if (!product) return null
        return { product, quantity: entry.quantity }
      })
      .filter((item): item is CartItem => item !== null)

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    const order: Order = {
      id: String(orders.length + 1),
      items,
      total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    }
    orders.push(order)
    cartItems = []

    return HttpResponse.json(order, { status: 201 })
  }),
]
