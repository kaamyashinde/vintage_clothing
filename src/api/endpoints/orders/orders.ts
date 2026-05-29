import { useMutation } from '@tanstack/react-query'
import type { UseMutationOptions } from '@tanstack/react-query'
import { customInstance } from '@/lib/axios'
import type { CreateOrderInput, Order } from '@/types'

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  return customInstance<Order>({
    url: '/orders',
    method: 'POST',
    data: input,
  })
}

export function useCreateOrder(
  options?: UseMutationOptions<Order, Error, CreateOrderInput>,
) {
  return useMutation({
    mutationFn: createOrder,
    ...options,
  })
}
