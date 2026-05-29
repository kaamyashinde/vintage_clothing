import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { queryClient } from '@/lib/queryClient'
import { HomePage } from '@/pages/HomePage'

describe('App', () => {
  it('renders home page', () => {
    const router = createMemoryRouter([{ path: '/', element: <HomePage /> }])
    render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    )
    expect(
      screen.getByRole('heading', { name: /vintage clothing marketplace/i }),
    ).toBeInTheDocument()
  })
})
