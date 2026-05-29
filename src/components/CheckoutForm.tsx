import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { checkoutFormSchema } from '@/lib/schemas'
import type { CheckoutFormValues } from '@/types'

export interface CheckoutFormProps {
  total: number
  onSubmit: (values: CheckoutFormValues) => void
  isSubmitting?: boolean
}

export function CheckoutForm({ total, onSubmit, isSubmitting = false }: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      shippingAddress: '',
      city: '',
      postalCode: '',
      country: '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset>
        <legend>Shipping details</legend>
        <p>Order total: ${total.toFixed(2)}</p>

        <label htmlFor="checkout-address">Address</label>
        <input id="checkout-address" {...register('shippingAddress')} />
        {errors.shippingAddress && <p role="alert">{errors.shippingAddress.message}</p>}

        <label htmlFor="checkout-city">City</label>
        <input id="checkout-city" {...register('city')} />
        {errors.city && <p role="alert">{errors.city.message}</p>}

        <label htmlFor="checkout-postal">Postal code</label>
        <input id="checkout-postal" {...register('postalCode')} />
        {errors.postalCode && <p role="alert">{errors.postalCode.message}</p>}

        <label htmlFor="checkout-country">Country</label>
        <input id="checkout-country" {...register('country')} />
        {errors.country && <p role="alert">{errors.country.message}</p>}
      </fieldset>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Placing order…' : 'Place order'}
      </Button>
    </form>
  )
}
