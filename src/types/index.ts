export type ProductCondition = 'Excellent' | 'Good' | 'Fair'

export interface Product {
  id: string
  title: string
  brand: string
  size: string
  condition: ProductCondition
  price: number
  category: string
  sellerId: string
  description: string
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'confirmed' | 'shipped'
  createdAt: string
}

export interface User {
  id: string
  email: string
  name: string
}

export interface ListingFormValues {
  title: string
  brand: string
  size: string
  condition: ProductCondition
  price: number
  category: string
  description: string
}

export interface CheckoutFormValues {
  shippingAddress: string
  city: string
  postalCode: string
  country: string
}

export interface ProductsResponse {
  items: Product[]
  total: number
  page: number
  pageSize: number
}

export interface CreateProductInput {
  title: string
  brand: string
  size: string
  condition: ProductCondition
  price: number
  category: string
  description: string
}

export interface CreateOrderInput {
  items: { productId: string; quantity: number }[]
  shippingAddress: string
  city: string
  postalCode: string
  country: string
}
