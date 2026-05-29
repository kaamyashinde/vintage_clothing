import type { Product } from '@/types'

const categories = ['Jackets', 'Dresses', 'Denim', 'Knitwear', 'Shirts', 'Accessories']
const brands = ["Levi's", 'Carhartt', 'Patagonia', 'Wrangler', 'Champion', 'Pendleton']
const conditions: Product['condition'][] = ['Excellent', 'Good', 'Fair']
const sizes = ['XS', 'S', 'M', 'L', 'XL']

export const initialProducts: Product[] = Array.from({ length: 20 }, (_, index) => {
  const id = String(index + 1)
  const category = categories[index % categories.length]
  const brand = brands[index % brands.length]
  const condition = conditions[index % conditions.length]
  const size = sizes[index % sizes.length]

  return {
    id,
    title: `Vintage ${category.slice(0, -1)} ${id}`,
    brand,
    size,
    condition,
    price: 25 + index * 12,
    category,
    sellerId: `seller-${(index % 3) + 1}`,
    description: `Authentic vintage ${category.toLowerCase()} from the ${70 + (index % 3) * 10}s.`,
    createdAt: new Date(2024, index % 12, (index % 28) + 1).toISOString(),
  }
})
