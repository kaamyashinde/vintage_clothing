import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { UseMutationOptions, UseQueryOptions } from '@tanstack/react-query'
import { customInstance } from '@/lib/axios'
import type { CreateProductInput, Product, ProductsResponse } from '@/types'

export const productsQueryKey = ['products'] as const

export function productQueryKey(id: string) {
  return [...productsQueryKey, id] as const
}

export async function getProducts(params?: {
  page?: number
  pageSize?: number
  category?: string
}): Promise<ProductsResponse> {
  const searchParams = new URLSearchParams()
  if (params?.page) searchParams.set('page', String(params.page))
  if (params?.pageSize) searchParams.set('pageSize', String(params.pageSize))
  if (params?.category) searchParams.set('category', params.category)
  const query = searchParams.toString()
  return customInstance<ProductsResponse>({
    url: `/products${query ? `?${query}` : ''}`,
    method: 'GET',
  })
}

export async function getProduct(id: string): Promise<Product> {
  return customInstance<Product>({
    url: `/products/${id}`,
    method: 'GET',
  })
}

export async function createProduct(input: CreateProductInput): Promise<Product> {
  return customInstance<Product>({
    url: '/products',
    method: 'POST',
    data: input,
  })
}

export function useProducts(
  params?: { page?: number; pageSize?: number; category?: string },
  options?: Omit<UseQueryOptions<ProductsResponse>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey: [...productsQueryKey, params],
    queryFn: () => getProducts(params),
    ...options,
  })
}

export function useProduct(
  id: string,
  options?: Omit<UseQueryOptions<Product>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey: productQueryKey(id),
    queryFn: () => getProduct(id),
    enabled: Boolean(id),
    ...options,
  })
}

export function useCreateListing(
  options?: UseMutationOptions<Product, Error, CreateProductInput>,
) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productsQueryKey })
    },
    ...options,
  })
}
