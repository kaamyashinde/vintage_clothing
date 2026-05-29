import { z } from 'zod'

export const listingFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  brand: z.string().min(1, 'Brand is required'),
  size: z.string().min(1, 'Size is required'),
  condition: z.enum(['Excellent', 'Good', 'Fair']),
  price: z.number().positive('Price must be greater than zero'),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
})

export const checkoutFormSchema = z.object({
  shippingAddress: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().min(1, 'Country is required'),
})
