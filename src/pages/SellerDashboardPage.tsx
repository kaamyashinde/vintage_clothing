import { toast } from 'sonner'
import { ListingForm } from '@/components/ListingForm'
import { useCreateListing } from '@/api/endpoints/products/products'
import type { ListingFormValues } from '@/types'

export function SellerDashboardPage() {
  const createListing = useCreateListing({
    onSuccess: (product) => {
      toast.success(`Listed "${product.title}"`)
    },
    onError: () => {
      toast.error('Failed to create listing')
    },
  })

  const handleSubmit = (values: ListingFormValues) => {
    createListing.mutate(values)
  }

  return (
    <main>
      <h1>Seller dashboard</h1>
      <p>Create a new vintage listing for the marketplace.</p>
      <ListingForm onSubmit={handleSubmit} isSubmitting={createListing.isPending} />
    </main>
  )
}
