import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { listingFormSchema } from '@/lib/schemas'
import type { ListingFormValues } from '@/types'

export interface ListingFormProps {
  onSubmit: (values: ListingFormValues) => void
  isSubmitting?: boolean
}

export function ListingForm({ onSubmit, isSubmitting = false }: ListingFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ListingFormValues>({
    resolver: zodResolver(listingFormSchema),
    defaultValues: {
      title: '',
      brand: '',
      size: '',
      condition: 'Good',
      price: 0,
      category: '',
      description: '',
    },
  })

  return (
    <form
      onSubmit={handleSubmit((values) => {
        onSubmit(values)
        reset()
      })}
    >
      <fieldset>
        <legend>Create listing</legend>

        <label htmlFor="listing-title">Title</label>
        <input id="listing-title" {...register('title')} />
        {errors.title && <p role="alert">{errors.title.message}</p>}

        <label htmlFor="listing-brand">Brand</label>
        <input id="listing-brand" {...register('brand')} />
        {errors.brand && <p role="alert">{errors.brand.message}</p>}

        <label htmlFor="listing-size">Size</label>
        <input id="listing-size" {...register('size')} />
        {errors.size && <p role="alert">{errors.size.message}</p>}

        <label htmlFor="listing-condition">Condition</label>
        <select id="listing-condition" {...register('condition')}>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </select>
        {errors.condition && <p role="alert">{errors.condition.message}</p>}

        <label htmlFor="listing-price">Price (USD)</label>
        <input
          id="listing-price"
          type="number"
          step="0.01"
          {...register('price', { valueAsNumber: true })}
        />
        {errors.price && <p role="alert">{errors.price.message}</p>}

        <label htmlFor="listing-category">Category</label>
        <input id="listing-category" {...register('category')} />
        {errors.category && <p role="alert">{errors.category.message}</p>}

        <label htmlFor="listing-description">Description</label>
        <textarea id="listing-description" rows={4} {...register('description')} />
        {errors.description && <p role="alert">{errors.description.message}</p>}
      </fieldset>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Publishing…' : 'Publish listing'}
      </Button>
    </form>
  )
}
